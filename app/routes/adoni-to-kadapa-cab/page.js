import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import BookingForm from '@/components/BookingForm';
import Link from 'next/link';
import styles from '../../services/service.module.css';
import { BUSINESS } from '@/lib/constants';

export const metadata = {
  title: 'Adoni to Kadapa Rental Car Price & Cab Fare | MANA Tours & Travels',
  description:
    'Check Adoni to Kadapa rental car price with MANA Tours & Travels (Car Travels in Kadapa). Transparent fares for AC Sedan, 7-Seater Ertiga, Innova Crysta & Self-Drive rentals (~205 km / 4 hrs). Call +91 99083 00718.',
  keywords: [
    'adoni to kadapa rental car price',
    'adoni to kadapa cab',
    'kadapa to adoni car rental',
    'car travels in kadapa',
    'mana tours kadapa',
  ],
  alternates: { canonical: '/routes/adoni-to-kadapa-cab' },
  openGraph: {
    title: 'Adoni to Kadapa Rental Car Price & Outstation Cab | MANA Tours',
    description:
      'Transparent Adoni ↔ Kadapa car rental prices for one-way drops, round trips, and self-drive pickups in Kadapa. 5.0★ Google Rated.',
    url: 'https://www.manatoursandtravels.com/routes/adoni-to-kadapa-cab',
    siteName: 'MANA Tours & Travels',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/images/hero-car.jpg', width: 1200, height: 630, alt: 'Adoni to Kadapa Rental Car Service — MANA Tours' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Adoni to Kadapa Rental Car Price | MANA Car Travels in Kadapa',
    description: 'Clean AC sedans, 7-seater Ertiga & Innova Crysta between Adoni and Kadapa with upfront pricing.',
    images: ['/images/hero-car.jpg'],
  },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Intercity Rental Car & Cab Service',
  name: 'Adoni to Kadapa Rental Car & Cab Service — MANA Tours & Travels',
  description:
    'Affordable Adoni to Kadapa and Kadapa to Adoni car rental with chauffeur or self-drive pickup in Kadapa. AC Sedans, 7-Seater Ertiga VXi, and Toyota Innova Crysta.',
  provider: {
    '@type': 'LocalBusiness',
    name: 'MANA Tours & Travels | Kadapa',
    telephone: '+919908300718',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Main Road, Near Seven Roads Junction',
      addressLocality: 'Kadapa',
      addressRegion: 'Andhra Pradesh',
      postalCode: '516001',
      addressCountry: 'IN',
    },
    url: 'https://www.manatoursandtravels.com',
  },
  areaServed: [
    { '@type': 'City', name: 'Adoni' },
    { '@type': 'City', name: 'Kadapa' },
    { '@type': 'City', name: 'Kurnool' },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is the Adoni to Kadapa rental car price?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'An Adoni to Kadapa AC Sedan (Etios / Dzire) one-way cab starts around ₹2,999–₹3,499 (~205 km, 4 hours). 7-seater Maruti Ertiga and Toyota Innova Crysta options are also available. For self-drive pickups from our Kadapa hub, sedans start at ₹1,499/day and Ertiga at ₹2,500/day.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the distance and travel time from Adoni to Kadapa by car?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The road distance from Adoni to Kadapa is approximately 205 km via Gooty / Tadipatri or Kurnool–Nandyal highways, taking around 4 to 4.5 hours depending on traffic.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are toll, parking, and driver charges transparent on Adoni–Kadapa bookings?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. MANA Car Travels in Kadapa shares complete fare details upfront before dispatch. Highway FASTag tolls and state parking are billed strictly at actuals with zero hidden fees.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I book a self-drive car from Kadapa to travel to Adoni or Kurnool?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! You can rent a sanitized self-drive car from MANA Kadapa (Sedan ₹1,499/day, Black XUV 3XO ₹1,999/day, 7-Seater Ertiga ₹2,500/day) with 250 km/day included, 2-minute digital KYC, and ₹15,000 refundable deposit or two-wheeler collateral.',
      },
    },
  ],
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.manatoursandtravels.com' },
    { '@type': 'ListItem', position: 2, name: 'Routes', item: 'https://www.manatoursandtravels.com/routes' },
    { '@type': 'ListItem', position: 3, name: 'Adoni to Kadapa Rental Car Price', item: 'https://www.manatoursandtravels.com/routes/adoni-to-kadapa-cab' },
  ],
};

const fareOptions = [
  { vehicle: 'Executive AC Sedan (Etios / Dzire)', trip: 'Adoni ↔ Kadapa One-Way Drop', km: '~205 km', price: 'From ₹2,999', note: '4+1 Seats · Chilled AC' },
  { vehicle: 'Executive AC Sedan (Round Trip)', trip: 'Same-Day / Next-Day Return', km: '~410 km', price: 'From ₹4,699', note: 'Includes Chauffeur & Fuel' },
  { vehicle: 'Maruti Suzuki Ertiga VXi (7-Seater)', trip: 'Adoni ↔ Kadapa Chauffeur Cab', km: '~205 km', price: 'From ₹4,199', note: '6+1 Seats · Family Luggage' },
  { vehicle: 'Toyota Innova Crysta (VIP 7-Seater)', trip: 'Executive Intercity Transfer', km: '~205 km', price: 'From ₹5,299', note: '7 Captain Seats · Highway Comfort' },
  { vehicle: 'Self-Drive Sedan / Ertiga (Kadapa Hub)', trip: 'Daily Rental (24 Hours)', km: '250 km/day incl.', price: '₹1,499 – ₹2,500/d', note: '0% Fuel Markup · 2-Min KYC' },
];

export default function AdoniToKadapaCabPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header />

      <div className={styles.serviceHero}>
        <div className="container">
          <div className={styles.heroBreadcrumb}>
            <Link href="/">Home</Link> › Routes › Adoni to Kadapa Rental Car Price
          </div>
          <div className={styles.heroIcon}>🚗</div>
          <h1 className={styles.heroTitle}>Adoni to Kadapa Rental Car Price &amp; Cab Service</h1>
          <p className={styles.heroSubtitle}>
            Looking for transparent <strong>Adoni to Kadapa rental car prices</strong> or trusted <strong>car travels in Kadapa</strong>? MANA Tours &amp; Travels operates 24/7 sanitized AC sedans, 7-seater Ertiga VXi, Innova Crysta &amp; self-drive vehicles across the Kurnool–Adoni–Kadapa corridor.
          </p>

          <div className={styles.routeInfo}>
            <div className={styles.routeInfoItem}><div className={styles.routeInfoValue}>~205 km</div><div className={styles.routeInfoLabel}>Road Distance</div></div>
            <div className={styles.routeInfoItem}><div className={styles.routeInfoValue}>4–4.5 hrs</div><div className={styles.routeInfoLabel}>Avg Drive Time</div></div>
            <div className={styles.routeInfoItem}><div className={styles.routeInfoValue}>5.0 ★</div><div className={styles.routeInfoLabel}>Google Rated</div></div>
            <div className={styles.routeInfoItem}><div className={styles.routeInfoValue}>24/7</div><div className={styles.routeInfoLabel}>Pickup Dispatch</div></div>
          </div>

          <div className={styles.heroCtas} style={{ marginTop: '24px' }}>
            <a href="#book" className="btn btn--primary btn--lg">Get Instant Adoni–Kadapa Quote</a>
            <a href={`tel:${BUSINESS.phone.pavan}`} className="btn btn--white btn--lg">Call {BUSINESS.phone.pavanDisplay}</a>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className={styles.contentGrid}>
            <div className={styles.mainCol}>
              <div className={styles.priceSection}>
                <h2>Adoni to Kadapa Rental Car Price Breakdown</h2>
                <div className="divider divider--left" style={{ marginBottom: '20px' }} />
                <div className="rate-table-wrap">
                  <table className="rate-table">
                    <thead>
                      <tr>
                        <th>Vehicle Option</th>
                        <th>Trip Plan</th>
                        <th>Distance</th>
                        <th>Starting Rate</th>
                        <th>Highlights</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fareOptions.map((r, i) => (
                        <tr key={i}>
                          <td><strong>{r.vehicle}</strong></td>
                          <td>{r.trip}</td>
                          <td>{r.km}</td>
                          <td className="price">{r.price}</td>
                          <td>{r.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '12px' }}>
                  Highway FASTag tolls &amp; parking billed at actuals. Zero hidden driver fees. Self-drive rentals from Kadapa include 250 km/day with ₹15,000 refundable deposit or two-wheeler collateral.
                </p>
              </div>

              <div style={{ marginTop: '32px' }}>
                <h3>Why Choose MANA Car Travels in Kadapa for Adoni Trips?</h3>
                <div className={styles.useCaseGrid} style={{ marginTop: '16px' }}>
                  {[
                    'Doorstep pickup in Adoni, Yemmiganur, Gooty & Kadapa',
                    'Verified 5.0★ Google-rated local fleet',
                    'Brand-new 7-Seater Ertiga VXi & XUV 3XO options',
                    'Direct Telugu & English support on WhatsApp',
                    'Same-day corporate, medical & family round trips',
                    'Zero fuel markup on Self-Drive rentals',
                  ].map((u, i) => (
                    <div key={i} className={styles.useCaseItem}>✓ {u}</div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: '32px' }}>
                <h3>Frequently Asked Questions</h3>
                <div className={styles.faqList}>
                  {faqSchema.mainEntity.map((f, i) => (
                    <div key={i} className={styles.faqItem}>
                      <div className={styles.faqQ}>{f.name}</div>
                      <div className={styles.faqA}>{f.acceptedAnswer.text}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: '32px' }}>
                <h3>Related Car Travels &amp; Self-Drive Links</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '12px' }}>
                  {[
                    { label: 'Self-Drive Cars in Kadapa', href: '/services/self-drive' },
                    { label: 'Outstation Cabs Kadapa', href: '/services/outstation-cabs' },
                    { label: 'Proddatur Cab Service', href: '/routes/proddatur-cab' },
                    { label: 'Kadapa → Hyderabad Cab', href: '/routes/kadapa-hyderabad-cab' },
                    { label: 'Kadapa → Tirupati Cab', href: '/routes/kadapa-tirupati-cab' },
                  ].map((r, i) => (
                    <Link key={i} href={r.href} className="btn btn--ghost btn--sm">→ {r.label}</Link>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.sideCol}>
              <div id="book" className={styles.stickyForm}><BookingForm compact defaultService="Outstation Cabs" /></div>
              <div className={styles.contactCard}>
                <p>Need today&apos;s exact Adoni ↔ Kadapa car fare?</p>
                <a href={`tel:${BUSINESS.phone.pavan}`} className="btn btn--primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Call {BUSINESS.phone.pavanDisplay}
                </a>
                <a
                  href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Hi Pavan, I want to check Adoni to Kadapa rental car price and availability.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn ${styles.waBtn}`}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  WhatsApp Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
