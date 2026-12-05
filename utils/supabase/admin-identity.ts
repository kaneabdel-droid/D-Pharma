import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { cache } from 'react'
import type { NextRequest, NextResponse } from 'next/server'
import type { User } from '@supabase/supabase-js'
import { ADMIN_SESSION_COOKIE_NAME, verifyAdminSessionToken } from '@/lib/admin/session'

// Client Supabase dédié à l'identité admin partagée entre produits DembaSolution
// (SIGGIE, D-QUINCA, ...) — projet Supabase de SIGGIE (source d'identité admin
// commune), cookie à domaine .dembasolution.com pour qu'il soit lisible par tous
// les produits hébergés sous ce domaine. Distinct du client habituel de
// utils/supabase/server.ts, qui reste scopé aux données du produit courant.
const ADMIN_COOKIE_OPTIONS = {
  name: 'sb-demba-admin',
  domain: '.dembasolution.com',
  sameSite: 'lax' as const,
  secure: true,
}

// Pour Server Components / Server Actions.
export async function createAdminIdentityClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.ADMIN_IDENTITY_SUPABASE_URL!,
    process.env.ADMIN_IDENTITY_SUPABASE_ANON_KEY!,
    {
      cookieOptions: ADMIN_COOKIE_OPTIONS,
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Appelé depuis un Server Component : sans effet si le middleware
            // rafraîchit déjà la session (même contrat que utils/supabase/server.ts).
          }
        },
      },
    }
  )
}

// layout.tsx et chaque action admin (gies/config/paiements) appelaient chacun
// leur propre getUser() réseau — jusqu'à 3-4 aller-retours pour une seule
// écriture (middleware + layout + action), ce qui ralentissait chaque action
// admin et multipliait les occasions d'un échec réseau transitoire ("fetch
// failed"). `cache()` de React mémoïse l'appel pour la durée d'une seule
// requête (une action + son re-rendu suite à revalidatePath comptent comme une
// seule requête serveur), donc un seul aller-retour réseau est réellement
// effectué. Un échec réseau est aussi capturé ici plutôt que de remonter en
// exception non gérée.
export const getSharedAdminUser = cache(async (): Promise<User | null> => {
  try {
    const cookieStore = await cookies()
    const verified = await verifyAdminSessionToken(cookieStore.get(ADMIN_SESSION_COOKIE_NAME)?.value)
    if (verified) {
      return {
        id: `superadmin:${verified.email}`,
        email: verified.email,
        aud: 'authenticated',
        app_metadata: {},
        user_metadata: {},
        created_at: new Date(verified.iat * 1000).toISOString(),
      } as User
    }
  } catch {
    // Repli vers Supabase SSO
  }
  try {
    const supabase = await createAdminIdentityClient()
    const { data: { user } } = await supabase.auth.getUser()
    return user
  } catch {
    return null
  }
})

// Pour le middleware — vérifie d'abord le cookie signé persistant (0 appel réseau).
export function createAdminIdentityMiddlewareClient(
  request: NextRequest,
  response: NextResponse
) {
  const signedToken = request.cookies.get(ADMIN_SESSION_COOKIE_NAME)?.value
  return {
    auth: {
      async getUser() {
        const verified = await verifyAdminSessionToken(signedToken)
        if (verified) {
          return {
            data: {
              user: {
                id: `superadmin:${verified.email}`,
                email: verified.email,
                aud: 'authenticated',
                app_metadata: {},
                user_metadata: {},
                created_at: new Date(verified.iat * 1000).toISOString(),
              } as User,
            },
            error: null,
          }
        }
        if (!process.env.ADMIN_IDENTITY_SUPABASE_URL || !process.env.ADMIN_IDENTITY_SUPABASE_ANON_KEY) {
          return { data: { user: null }, error: null }
        }
        return createServerClient(
          process.env.ADMIN_IDENTITY_SUPABASE_URL!,
          process.env.ADMIN_IDENTITY_SUPABASE_ANON_KEY!,
          {
            cookieOptions: ADMIN_COOKIE_OPTIONS,
            cookies: {
              getAll() {
                return request.cookies.getAll()
              },
              setAll(cookiesToSet) {
                cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
                cookiesToSet.forEach(({ name, value, options }) =>
                  response.cookies.set(name, value, options)
                )
              },
            },
          }
        ).auth.getUser()
      },
    },
  } as any
}
