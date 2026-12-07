import Link from 'next/link'
import { ArrowLeft, CheckCircle2, ShieldCheck, Sparkles, BookOpen, Receipt, XCircle, HardDrive, Download, Apple, Smartphone } from 'lucide-react'
import LanguageSelector from '@/components/LanguageSelector'
import { getDictionary, getLocale } from '@/dictionaries'

export const metadata = {
  title: 'Tarifs Officine — D-PHARMA',
}

export default async function TarifsDpharmaPage() {
  const locale = await getLocale()
  const dict = await getDictionary(locale)
  const lp = dict.landing_pharma || {}

  const standardFeatures = [
    'Point de Vente (POS) tactile & scan code-barres ultra-rapide (< 2 sec)',
    'Gestion complète des stocks, catalogue spécialités & génériques',
    'Contrôle strict des dates de péremption par lots & alertes anti-gaspillage',
    'Commandes d’approvisionnement grossistes (Laborex, Ubipharm, Copharbiotec)',
    'Caisse quotidienne, contrôle des écarts & encaissements Wave, Orange Money, Espèces',
    'Gestion des retours grossistes & suivi des avoirs fournisseurs',
    'Clients en compte, carnets de crédit & prise en charge Tiers-Payant / Assurances',
    'Liaison clinique D-Santé & accords de substitution d’ordonnances en direct',
    'Fonctionnement 100% hors-ligne (PWA) résilient',
  ]

  const premiumFeatures = [
    'Toutes les fonctionnalités incluses dans l’offre Standard',
    'Comptabilité Complète SYSCOHADA (Partie double pure, Journal, Grand Livre, Balance)',
    'Déclaration de TVA automatisée (DGID Sénégal) et états fiscaux préparatoires',
    'Télétransmission dématérialisée des bordereaux Tiers-Payant (IPM, CMU, Assurances)',
    'Compte de résultat & analyse de marge officinale en temps réel',
    'Accès Démo en direct illimité pour tester immédiatement',
    'Support technique prioritaire dédié 7j/7',
  ]

  return (
    <div className="bg-background min-h-screen font-sans text-foreground">
      <main>
        {/* Hero Header */}
        <section className="py-16 lg:py-20 bg-gradient-to-br from-surface to-background relative border-b border-surface-border">
          <div className="absolute top-4 right-4">
            <LanguageSelector currentLang={locale} />
          </div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
            <Link
              href="/"
              className="text-sm font-medium text-foreground-muted hover:text-primary inline-flex items-center gap-2 mb-6"
            >
              <ArrowLeft className="w-4 h-4" />{' '}
              {locale === 'ar' ? 'العودة للرئيسية' : locale === 'en' ? 'Back to home' : "Retour à l'accueil"}
            </Link>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" /> Grille Tarifaire Transparente
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-heading tracking-tight mb-4">
              Tarification D-PHARMA
            </h1>
            <p className="text-lg text-foreground-muted max-w-2xl mx-auto leading-relaxed">
              Choisissez le niveau adapté à votre officine. Équipez tous vos comptoirs sans surcoût par poste.
            </p>
          </div>
        </section>

        {/* Pricing Cards Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
            <div className="grid md:grid-cols-2 gap-8 items-stretch">

              {/* Plan Standard */}
              <div className="rounded-3xl border border-surface-border p-8 bg-surface shadow-sm relative flex flex-col justify-between">
                <div>
                  <div className="mb-4">
                    <span className="px-3 py-1 rounded-full bg-surface-border text-foreground text-xs font-bold uppercase tracking-wider">
                      Gestion d’Officine
                    </span>
                    <h2 className="text-2xl font-extrabold text-foreground font-heading mt-3">
                      Niveau Standard
                    </h2>
                    <p className="text-xs text-foreground-muted mt-1">
                      Idéal pour informatiser les ventes, le stock, la caisse et les commandes.
                    </p>
                  </div>

                  <div className="my-6 p-5 rounded-2xl bg-surface-hover border border-surface-border">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-black text-foreground tracking-tight">100.000</span>
                      <span className="text-sm font-bold text-foreground-muted">FCFA / an</span>
                    </div>
                    <p className="text-xs text-foreground-muted mt-1">
                      Facturé annuellement • 7 jours d&apos;essai gratuit
                    </p>
                  </div>

                  <div className="space-y-3 mb-8">
                    <span className="text-xs font-bold uppercase tracking-wider text-foreground-muted block">
                      Inclus dans Standard :
                    </span>
                    <div className="space-y-2.5">
                      {standardFeatures.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs text-foreground">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                      <div className="flex items-start gap-2.5 text-xs text-foreground-muted/70 pt-1">
                        <XCircle className="w-4 h-4 text-danger/60 shrink-0 mt-0.5" />
                        <span>Comptabilité SYSCOHADA (Non incluse)</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-xs text-foreground-muted/70">
                        <XCircle className="w-4 h-4 text-danger/60 shrink-0 mt-0.5" />
                        <span>Déclaration TVA DGID (Non incluse)</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-surface-border">
                  <Link
                    href="/checkout?plan=standard"
                    className="w-full block py-3.5 px-6 rounded-xl border-2 border-primary text-primary font-bold text-center text-sm hover:bg-primary hover:text-white transition-all shadow-xs"
                  >
                    Choisir Standard (100.000 FCFA / an)
                  </Link>
                </div>
              </div>

              {/* Plan Premium */}
              <div className="rounded-3xl border-2 border-primary p-8 bg-surface shadow-xl relative flex flex-col justify-between">
                <div className="absolute top-5 right-6 sm:right-8 bg-primary text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-md z-10">
                  Recommandé • Compta & Fiscal
                </div>

                <div>
                  <div className="mb-4 pr-36">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                      Gestion Intégrale + SYSCOHADA
                    </span>
                    <h2 className="text-2xl font-extrabold text-foreground font-heading mt-3">
                      Niveau Premium
                    </h2>
                    <p className="text-xs text-foreground-muted mt-1">
                      Gestion totale avec comptabilité à partie double et liasse TVA conforme DGID.
                    </p>
                  </div>

                  <div className="my-6 p-5 rounded-2xl bg-primary/5 border border-primary/20">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-black text-primary tracking-tight">120.000</span>
                      <span className="text-sm font-bold text-foreground-muted">FCFA / an</span>
                    </div>
                    <p className="text-xs text-foreground-muted mt-1">
                      Facturé annuellement • Soit seulement 10.000 FCFA / mois
                    </p>
                  </div>

                  <div className="space-y-3 mb-8">
                    <span className="text-xs font-bold uppercase tracking-wider text-foreground-muted block">
                      Inclus dans Premium :
                    </span>
                    <div className="space-y-2.5">
                      {premiumFeatures.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs text-foreground">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span className={idx >= 1 && idx <= 3 ? 'font-bold text-primary' : ''}>
                            {feat}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-surface-border space-y-2.5">
                  <Link
                    href="/checkout?plan=premium"
                    className="w-full block py-3.5 px-6 rounded-xl bg-primary text-white font-bold text-center text-sm hover:bg-primary-hover transition-all shadow-md shadow-primary/20"
                  >
                    Souscrire Premium (120.000 FCFA / an)
                  </Link>
                  <Link
                    href="/decouvrir-dpharma"
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-primary/30 text-primary font-bold text-center text-xs hover:bg-primary/10 transition-colors shadow-xs"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                    <span>Tester la Démo Premium en direct</span>
                  </Link>
                </div>
              </div>

            </div>

            <div className="mt-12 text-center text-xs text-foreground-muted">
              <ShieldCheck className="w-4 h-4 text-emerald-600 inline mr-1 -mt-0.5" />
              Paiement 100% sécurisé via Wave, Orange Money, Carte Bancaire ou Virement bancaire. 7 jours d&apos;essai sans engagement.
            </div>
          </div>
        </section>

        {/* Option Local — Autonome sans Internet */}
        <section id="local" className="py-16 bg-surface border-t border-surface-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase text-primary">
                <HardDrive className="w-3.5 h-3.5" /> Option Local · 100 % Hors-ligne
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-heading">D-PHARMA Local — Installez sur PC, Mac &amp; Mobile</h2>
              <p className="text-foreground-muted">
                Continuez à servir vos patients même sans Internet : stocks, péremptions, caisse POS, Tiers-Payant &amp; reçus PDF en local, avec essai gratuit 7 jours inclus.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a href="/downloads/D-PHARMA-Local-Setup.exe" download className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white shadow hover:opacity-90">
                  <Download className="w-4 h-4" /> Installer sur Windows (.exe)
                </a>
                <a href="/downloads/D-PHARMA-Local-Installer-Mac.command" download className="inline-flex items-center gap-2 rounded-xl border border-surface-border bg-background px-5 py-2.5 text-sm font-bold text-foreground hover:border-primary">
                  <Apple className="w-4 h-4" /> Installer sur Mac (.command)
                </a>
                <a href="/downloads/D-PHARMA-Local-Installer-Linux.sh" download className="inline-flex items-center gap-2 rounded-xl border border-surface-border bg-background px-4 py-2.5 text-sm font-bold text-foreground hover:border-primary">
                  Linux (.sh)
                </a>
                <a href="/local-app/index.html" className="inline-flex items-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-5 py-2.5 text-sm font-bold text-primary hover:bg-primary/20">
                  <Smartphone className="w-4 h-4" /> Ouvrir / Installer sur Mobile
                </a>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { id: 'standard', name: 'Standard Local', sub: 'Gestion d’Officine · POS, Stocks, Péremptions & Grossistes', unlimited: '375 000 F', tranche: '2 × 187 500 F', annual: '95 000 F/an', monthly: '8 000 F/mois' },
                { id: 'premium', name: 'Premium Local (SYSCOHADA)', sub: 'Standard + Comptabilité SYSCOHADA, TVA DGID & Tiers-Payant', unlimited: '450 000 F', tranche: '2 × 225 000 F', annual: '110 000 F/an', monthly: '9 500 F/mois' },
              ].map((p) => (
                <div key={p.id} className="rounded-3xl border border-surface-border bg-background p-7 flex flex-col justify-between space-y-6 shadow-sm">
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold font-heading">{p.name}</h3>
                    <p className="text-xs text-foreground-muted">{p.sub}</p>
                    <div className="rounded-2xl bg-primary/5 border border-primary/20 p-4 space-y-1">
                      <p className="text-[11px] uppercase font-bold text-primary">Licence illimitée (à vie)</p>
                      <p className="text-3xl font-black text-foreground">{p.unlimited}</p>
                      <p className="text-xs text-foreground-muted">ou {p.tranche}</p>
                    </div>
                    <div className="text-sm space-y-1.5 pt-1 text-foreground-muted">
                      <p className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Abonnement annuel : <strong className="text-foreground">{p.annual}</strong></p>
                      <p className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Option mensuelle : <strong className="text-foreground">{p.monthly}</strong></p>
                      <p className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Essai gratuit 7 jours inclus</p>
                    </div>
                  </div>
                  <Link href={`/checkout-local?plan=${p.id}`} className="w-full text-center rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white hover:opacity-90">
                    Commander {p.name}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-foreground text-background py-10 border-t border-surface-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xl font-bold font-heading text-background mb-2 block">D-PHARMA</span>
          <p className="text-background/50 text-xs">
            © {new Date().getFullYear()} {lp.footer?.rights || 'Demba Solution. Tous droits réservés.'}
          </p>
        </div>
      </footer>
    </div>
  )
}
