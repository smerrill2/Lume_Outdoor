import { serviceAreaTowns } from '@/lib/serviceAreas'

/* One shared identity for structured data. The website used to call itself
   "Lume Outdoor" while the Google Business Profile, Facebook, and Instagram all say
   "Lume Outdoor Lighting". The shared @id plus alternateName and sameAs tell Google
   these are all the same business. */
const SITE_ORIGIN = 'https://www.lumeoutdoor.com'

export const BUSINESS_NAME = 'Lume Outdoor Lighting'
export const LOCAL_BUSINESS_SCHEMA_ID = `${SITE_ORIGIN}/#business`
const WEBSITE_SCHEMA_ID = `${SITE_ORIGIN}/#website`

const businessAlternateNames = ['Lūme Outdoor Lighting', 'Lume Outdoor']

const businessProfileUrls = [
  'https://www.google.com/maps?cid=9229695583882484431',
  'https://www.facebook.com/profile.php?id=61575907045065',
  'https://www.instagram.com/lumeoutdoorlighting/',
  'https://www.linkedin.com/company/107065988/',
  'https://linktr.ee/lumeoutdoorlighting',
]

/* Reference for other pages' schema (service provider, blog publisher) so they
   point at the full business entity on the homepage instead of redefining it. */
export const localBusinessReference = {
  '@type': 'LocalBusiness',
  '@id': LOCAL_BUSINESS_SCHEMA_ID,
  name: BUSINESS_NAME,
  url: SITE_ORIGIN,
  telephone: '+1-316-655-1270',
}

export const homepageBusinessSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': WEBSITE_SCHEMA_ID,
      url: `${SITE_ORIGIN}/`,
      name: BUSINESS_NAME,
      alternateName: businessAlternateNames,
      publisher: { '@id': LOCAL_BUSINESS_SCHEMA_ID },
    },
    {
      '@type': 'LocalBusiness',
      '@id': LOCAL_BUSINESS_SCHEMA_ID,
      name: BUSINESS_NAME,
      alternateName: businessAlternateNames,
      description:
        'Landscape and outdoor lighting design, installation, and repair for homes and businesses in Wichita, Kansas and surrounding towns.',
      url: `${SITE_ORIGIN}/`,
      logo: `${SITE_ORIGIN}/Lumepng.png`,
      image: `${SITE_ORIGIN}/Hero_photo.jpg`,
      telephone: '+1-316-655-1270',
      email: 'Drake@lumeoutdoorlighting.com',
      foundingDate: '2020',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Wichita',
        addressRegion: 'KS',
        addressCountry: 'US',
      },
      areaServed: serviceAreaTowns.map((town) => ({
        '@type': 'City',
        name: `${town.name}, KS`,
      })),
      sameAs: businessProfileUrls,
    },
  ],
}
