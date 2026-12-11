import { BUSINESS } from '@/lib/constants';

export const metadata = {
  title: 'Attach Your Car in Kadapa — Earn ₹35k–₹75k/Mo (70% Share) | MANA Fleet Partner',
  description:
    'Own a car in Kadapa, Tirupati, Proddatur, Kurnool or Adoni? Attach your Sedan, Ertiga, XUV or Innova to MANA Tours & Travels. 70% Tier-1 revenue share, DCO plans for 2012–2026 cars, weekly Monday UPI payouts & written agreement. Call +91 99083 00718.',
  keywords: [
    'attach car to travels in kadapa',
    'car attachment in kadapa',
    'attach my car for rent in kadapa',
    'vehicle attachment travels kadapa',
    'attach ertiga innova in kadapa',
    'car partner program kadapa',
    'yellow board car attachment kadapa',
    'attach car in tirupati kurnool proddatur',
    'driver cum owner cab attachment kadapa',
    'earn monthly income from car kadapa',
    'MANA Tours and Travels partner',
  ],
  alternates: {
    canonical: '/partner',
  },
  openGraph: {
    title: 'Attach Your Car in Kadapa — Earn ₹35k–₹75k/Mo | MANA Fleet Partner',
    description:
      'Attach your car to Rayalaseema’s 5.0★ travel network. Guaranteed 70% Tier-1 revenue share, ₹0 joining fee, and Monday UPI settlements.',
    url: `${BUSINESS.website}/partner`,
    siteName: 'MANA Tours & Travels',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/images/partner-hero.jpg', width: 1200, height: 630, alt: 'Attach Your Vehicle to MANA Tours' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Attach Your Car in Kadapa (70% Share) | MANA Tours',
    description: 'Turn your car into monthly income across Kadapa, Tirupati, Kurnool & Rayalaseema. ₹0 joining fee.',
    images: ['/images/partner-hero.jpg'],
  },
};

export default function PartnerLayout({ children }) {
  const partnerSchemas = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${BUSINESS.website}/partner#service`,
        serviceType: 'Commercial & Self-Drive Car Attachment Program',
        name: 'MANA Fleet Partner & Car Attachment Program — Kadapa & Rayalaseema',
        description:
          'Vehicle owners across Kadapa, Tirupati, Proddatur, Pulivendula, Kurnool, and Adoni can attach Sedans, 7-Seater Ertigas, SUVs, Innova Crystas, and Tempo Travellers to MANA Tours & Travels with up to 70% net revenue share and weekly UPI payouts.',
        areaServed: [
          { '@type': 'City', name: 'Kadapa' },
          { '@type': 'City', name: 'Tirupati' },
          { '@type': 'City', name: 'Proddatur' },
          { '@type': 'City', name: 'Pulivendula' },
          { '@type': 'City', name: 'Kurnool' },
          { '@type': 'City', name: 'Adoni' },
          { '@type': 'City', name: 'Rayachoty' },
        ],
        provider: {
          '@type': 'LocalBusiness',
          name: 'MANA Tours & Travels | Kadapa',
          telephone: BUSINESS.phone.pavan,
          url: BUSINESS.website,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How much can I earn by attaching my car to MANA Tours in Kadapa?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Owners earn ₹28,000–₹42,000/month with Sedans, ₹36,000–₹52,000/month with Ertiga 7-seaters, and ₹48,000–₹68,000/month with Innova Crystas under our 70% Tier-1 net revenue share.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I attach a 2012–2020 car or drive my own car (DCO)?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. 2021–2026 vehicles qualify for Tier 1 (70% share), 2017–2020 vehicles qualify for Tier 2 (65% on-demand share), and well-maintained 2012–2016 vehicles are onboarded under Tier 3 Driver-Cum-Owner (DCO) / Overflow dispatch.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is there any joining fee or security deposit to attach my car?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Joining MANA Tours & Travels as a fleet partner is 100% free with zero registration fee and zero platform subscription.',
            },
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BUSINESS.website },
          { '@type': 'ListItem', position: 2, name: 'Fleet Partner Program', item: `${BUSINESS.website}/partner` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(partnerSchemas) }}
      />
      {children}
    </>
  );
}
