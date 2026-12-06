import LicencesClient from './LicencesClient'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Licences Locales — D-PHARMA Admin' }

export default function AdminLicencesPage() {
  return <LicencesClient hasSigningKey={Boolean(process.env.DPHARMA_LICENSE_PRIVATE_KEY_JWK?.trim())} />
}

