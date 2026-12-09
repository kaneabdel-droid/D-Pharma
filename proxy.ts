import { NextResponse, type NextRequest } from 'next/server'
import { updateSession } from '@/utils/supabase/proxy'

// Next.js 16 : convention native proxy (remplace l'ancien middleware.ts)
export async function proxy(request: NextRequest) {
  if (process.env.DEMBA_LOCAL_MODE === '1') {
    if (request.nextUrl.pathname === '/' || request.nextUrl.pathname === '/login') { const url = request.nextUrl.clone(); url.pathname = '/dashboard'; return NextResponse.redirect(url) }
    return NextResponse.next({ request })
  }
  try {
    return await updateSession(request)
  } catch (error) {
    console.error('Proxy fallback:', error)
    return NextResponse.next({ request })
  }
}

export const config = {
  matcher: [
    // Tout sauf les fichiers statiques, images et polices
    '/((?!_next/static|_next/image|favicon.ico|downloads/|local-app/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|exe|zip|command|sh)$).*)',
  ],
}
