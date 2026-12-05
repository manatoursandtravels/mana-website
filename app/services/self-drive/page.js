import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import BookingForm from '@/components/BookingForm';
import GoogleReviews from '@/components/GoogleReviews';
import SelfDrivePricingMatrix from '@/components/SelfDrivePricingMatrix';
import SelfDriveFleetShowcase from '@/components/SelfDriveFleetShowcase';
import Link from 'next/link';
import { BUSINESS, RATES } from '@/lib/constants';
import { SelfDriveIllustration } from '@/components/Illustrations';
import styles from './self-drive.module.css';

export const metadata = {
  title: 'Self Drive Cars in Kadapa from ₹1,499/Day — Rent Cars Without Driver | MANA',
  description:
    '#1 Self drive cars in Kadapa from ₹1,499/day. Rent sanitized sedans & 7-seater MPVs with FASTag, zero hidden costs, 24/7 roadside assistance, and instant 2-min digital KYC. Doorstep delivery across Kadapa. Call +91 99083 00718.',
  alternates: {
    canonical: '/services/self-drive',
  },
  openGraph: {
    title: 'Self Drive Cars in Kadapa from ₹1,499/Day | MANA Tours & Travels',
    description: 'Rent sanitized self-drive sedans & 7-seater MPVs in Kadapa. Doorstep delivery, FASTag enabled, zero hidden costs. ₹800 OFF on weekly bookings.',
    url: 'https://www.manatoursandtravels.com/services/self-drive',
    siteName: 'MANA Tours & Travels Kadapa',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/images/fleet-etios-sedan.jpg', width: 1200, height: 630, alt: 'MANA Self Drive Cars in Kadapa' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Self Drive Cars in Kadapa from ₹1,499/Day | MANA Tours',
    description: 'Rent self drive cars in Kadapa. Instant 2-min WhatsApp KYC, doorstep delivery, clean AC cars.',
    images: ['/images/fleet-etios-sedan.jpg'],
  },
};

const fleetOptions = [
  {
    name: 'Toyota Etios / Swift Dzire',
    category: 'Executive Sedan',
    img: '/images/fleet-etios-sedan.jpg',
    specs: ['Manual', 'Petrol / Diesel', '5 Seats', '592L Boot', 'Chilled AC'],
    dailyPrice: '₹1,499',
    weeklyPrice: '₹9,693 (Save ₹800)',
    bestFor: 'City commutes, family trips & weekend getaways across South India',
  },
  {
    name: 'Mahindra XUV 3XO (Black Edition)',
    category: 'Compact Turbo SUV',
    img: '/images/fleet-xuv-3xo.png',
    specs: ['Manual / Auto', 'Turbo Petrol', '5 Seats', 'Skyroof & ADAS', 'Dual AC'],
    dailyPrice: '₹1,999',
    weeklyPrice: '₹13,193 (Save ₹800)',
    bestFor: 'Thrilling road trips, young explorers, Gandikota canyon drives & highway escapes',
  },
  {
    name: 'Maruti Suzuki Ertiga VXi',
    category: 'Comfort 7-Seater MPV',
    img: '/images/fleet-ertiga-mpv.jpg',
    specs: ['Manual', 'Smart Hybrid', '7 Seats', 'Flexible Luggage', 'Dual AC'],
    dailyPrice: '₹2,500',
    weeklyPrice: '₹16,700 (Save ₹800)',
    bestFor: 'Large families, pilgrimages, group vacations & temple circuits',
  },
  {
    name: 'Toyota Innova Crysta',
    category: 'Premium Luxury MPV',
    img: '/images/fleet-innova-crysta.jpg',
    specs: ['Manual', 'Diesel', '7 Captain Seats', 'Heavy Luggage', 'Climate Control'],
    dailyPrice: '₹2,999',
    weeklyPrice: '₹20,193 (Save ₹800)',
    bestFor: 'VIP road trips, wedding travel, corporate outstation & multi-day tours',
  },
];

const selfDriveSteps = [
  {
    step: '1',
    title: 'Pick Your Car & Dates',
    desc: 'Choose your perfect vehicle and rental window via WhatsApp or our online form. Availability confirmed in minutes — no waiting.',
  },
  {
    step: '2',
    title: 'Instant 2-Min KYC',
    desc: 'Share your Driving License and Aadhaar digitally. Verified instantly — zero physical office visit, zero paperwork queue.',
  },
  {
    step: '3',
    title: 'Keys at Your Door',
    desc: 'Vehicle delivered spotless to your doorstep anywhere in Kadapa. Full walkthrough, fuel check, and handover in under 10 minutes.',
  },
  {
    step: '4',
    title: 'Drive. Return. Refund.',
    desc: 'Enjoy complete freedom. Return at the same fuel level and receive your full security deposit refund on the spot — zero delays, zero friction.',
  },
];

const selfDriveFaqs = [
  {
    q: 'What is your fuel policy — do you provide any fuel?',
    a: 'We operate on a 100% Customer-Managed Fuel policy. You receive the car with the fuel gauge recorded at handover — you fill as you need and return at the exact same level. You pay only for what you actually drive. No fuel surcharges, no inflated estimates — complete transparency every time.',
  },
  {
    q: 'How does the ₹800 weekly discount work?',
    a: 'Book any self-drive vehicle for 7 or more consecutive days and a flat ₹800 is deducted automatically at checkout. Our 7-day Executive Sedan package drops from ₹10,493 to just ₹9,693 — an effective rate under ₹1,385 per day for complete travel freedom. No codes, no conditions.',
  },
  {
    q: 'What documents do I need to rent a self-drive car?',
    a: 'Just two documents: (1) Original Valid Indian Driving License — 4-wheeler class, minimum 1 year old, and (2) Aadhaar Card or Passport as address proof. Minimum renter age is 21 years. The entire KYC process is digital and takes under 2 minutes — no office visit required.',
  },
  {
    q: 'Is there a security deposit, and when do I get it back?',
    a: 'Yes — choose ₹15,000 refundable security deposit (via UPI/Cash) OR park a Two-Wheeler with original documents at our Kadapa hub until return. Rental charges are paid in advance at handover. The moment you return the car and it clears our quick condition check, your deposit or two-wheeler is returned immediately.',
  },
  {
    q: 'Can I take the car to Bangalore, Hyderabad, Chennai, or other states?',
    a: 'Absolutely. All our self-drive vehicles hold valid National Permits, active FASTag accounts, and comprehensive commercial insurance — fully compliant for interstate travel across Karnataka, Tamil Nadu, Telangana, and Andhra Pradesh. Explore South India without limits.',
  },
];

export default function SelfDriveLandingPage() {
  return (
    <>
      {/* ══ DEDICATED SCHEMA.ORG LOCALBUSINESS & AUTORENTAL ══ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'AutoRental',
            '@id': 'https://www.manatoursandtravels.com/services/self-drive#autorental',
            name: 'MANA Self Drive Cars in Kadapa',
            alternateName: [
              'Self Drive Cars in Kadapa',
              'Self Drive Car Rental Kadapa',
              'Car Rental Without Driver Kadapa',
              'Daily Car Rentals Kadapa',
              'MANA Tours & Travels Self Drive',
            ],
            description:
              '#1 Self drive car rental agency in Kadapa. Sanitized hatchbacks, sedans, and 7-seater MPVs starting from ₹1,499/day with FASTag, 24/7 roadside assistance, and instant 2-minute digital KYC.',
            image: 'https://www.manatoursandtravels.com/images/fleet-etios-sedan.jpg',
            url: 'https://www.manatoursandtravels.com/services/self-drive',
            telephone: '+919908300718',
            priceRange: '₹1,499 - ₹2,999',
            currenciesAccepted: 'INR',
            paymentAccepted: 'Cash, UPI, Credit Card, Debit Card, Net Banking',
            hasMap:
              'https://www.google.com/maps/place/MANA+Tours+%26+Travels+%7C+Kadapa/@14.4753307,78.8006914,14.5z/data=!4m14!1m7!3m6!1s0x4655d0c639a1eecf:0xb16ecf98c511b010!2sMANA+Tours+%26+Travels+%7C+Kadapa!8m2!3d14.4601018!4d78.6723772',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Main Road, Near Seven Roads Junction',
              addressLocality: 'Kadapa',
              addressRegion: 'Andhra Pradesh',
              postalCode: '516001',
              addressCountry: 'IN',
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: '14.4601018',
              longitude: '78.6723772',
            },
            openingHoursSpecification: {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: [
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday',
                'Sunday',
              ],
              opens: '00:00',
              closes: '23:59',
            },
            areaServed: [
              { '@type': 'City', name: 'Kadapa' },
              { '@type': 'City', name: 'Proddatur' },
              { '@type': 'City', name: 'Pulivendula' },
              { '@type': 'City', name: 'Rayachoty' },
              { '@type': 'AdministrativeArea', name: 'Rayalaseema' },
            ],
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Self Drive Cars in Kadapa Fleet & Tariffs',
              itemListElement: [
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Car',
                    name: 'Toyota Etios / Swift Dzire Self Drive',
                    model: 'Sedan',
                    seatingCapacity: 5,
                  },
                  price: '1499',
                  priceCurrency: 'INR',
                  unitText: 'DAY',
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Car',
                    name: 'Maruti Suzuki Ertiga 7-Seater Self Drive',
                    model: 'MPV',
                    seatingCapacity: 7,
                  },
                  price: '2500',
                  priceCurrency: 'INR',
                  unitText: 'DAY',
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Car',
                    name: 'Toyota Innova Crysta Luxury Self Drive',
                    model: 'Luxury MPV',
                    seatingCapacity: 7,
                  },
                  price: '2999',
                  priceCurrency: 'INR',
                  unitText: 'DAY',
                },
              ],
            },
          }),
        }}
      />

      <Header />

      {/* ══ 1. HERO SECTION ══ */}
      <section className={styles.selfDriveHero}>
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroLeft}>
              <div className={styles.heroPill}>
                <span>🔑 #1 Self Drive Cars in Kadapa — Rent Without Driver</span>
              </div>

              <h1 className={styles.heroTitle}>
                Self Drive Cars in Kadapa<br />
                <span className={styles.heroTitleGradient}>Your Car, Your Rules from ₹1,499/Day.</span>
              </h1>

              <p className={styles.heroSubtitle}>
                Kadapa&apos;s #1 self-drive fleet — sanitised, fully insured, and FASTag-equipped sedans &amp; MPVs you can drive anywhere in South India. No driver. No compromise. Zero hidden costs.
              </p>

              {/* 🎁 First-Time Customer ₹150 OFF Welcome Deal */}
              <div className={styles.newCustomerOfferBox}>
                <div className={styles.ncobBadge}>
                  🎁 FIRST-TIME CUSTOMER EXCLUSIVE • FLAT ₹150 OFF
                </div>
                <div className={styles.ncobBody}>
                  <div className={styles.ncobIcon}>⚡</div>
                  <div>
                    <div className={styles.ncobTitle}>Flat ₹150 OFF on Your First Booking!</div>
                    <div className={styles.ncobDesc}>
                      First time renting with MANA? Enjoy an instant <strong>Flat ₹150 discount</strong> on your first self-drive car rental or outstation trip with digital DL verification in Kadapa.
                    </div>
                    <div className={styles.ncobTerms}>
                      🎉 <strong>Welcome Offer:</strong> Apply deal directly in the booking form or mention <strong>MANA150</strong> on WhatsApp / Call!
                    </div>
                  </div>
                </div>
              </div>

              {/* 👕 Weekly Promo Banner + Free T-Shirt */}
              <div className={styles.weeklyPromoBox}>
                <div className={styles.wpbIcon}>👕</div>
                <div>
                  <div className={styles.wpbTitle}>Save ₹800 + Free MANA Branded Logo T-Shirt on 7-Day Bookings!</div>
                  <div className={styles.wpbDesc}>
                    7-Day Sedan plan now only <strong>₹9,693</strong> (down from ₹10,493) plus a complimentary 100% cotton MANA Tours branded T-Shirt in your choice of <strong>M, L, or XL</strong>!
                  </div>
                </div>
              </div>

              {/* ⛽ Prominent Fuel Policy Callout */}
              <div className={styles.fuelPolicyBanner}>
                <div className={styles.fuelIconWrap}>⛽</div>
                <div>
                  <div className={styles.fuelPolicyTitle}>100% Customer-Managed Fuel — Maximum Transparency</div>
                  <div className={styles.fuelPolicyDesc}>
                    <strong>Zero fuel markup from our side.</strong> You pick up the car at the recorded fuel level, fill as you drive, and return at the same level. You pay only for the fuel you actually use — never a rupee more.
                  </div>
                </div>
              </div>

              <div className={styles.heroCtas}>
                <a href="#booking" className="btn btn--primary btn--xl">
                  🚗 Reserve Your Car — Check Availability
                </a>
                <Link href="/self-drive-kyc" className="btn btn--white btn--xl" style={{ borderColor: 'var(--brass-border)', color: 'var(--brass-light)' }}>
                  ⚡ Fast-Track 2-Min Digital KYC
                </Link>
                <a
                  href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Hi Pavan, I want to check Self-Drive car availability in Kadapa.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--white btn--xl"
                >
                  💬 WhatsApp for Instant Quote
                </a>
              </div>
            </div>

            {/* Hero Right: 3D Offer Highlight & Quick Quote Card */}
            <div className={styles.heroOfferCard}>
              <div className={styles.heroOfferBadge}>Best Price Guaranteed</div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <SelfDriveIllustration size={64} />
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--charcoal-900)' }}>
                    Executive Self-Drive Fleet
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--charcoal-500)' }}>Toyota Etios &amp; Swift Dzire</p>
                </div>
              </div>

              <div className={styles.priceTagSection}>
                <span className={styles.priceTagLabel}>Standard Daily Rate</span>
                <div className={styles.priceTagValue}>
                  <span className={styles.priceNumber}>₹1,499</span>
                  <span className={styles.pricePeriod}>/ 24 Hours</span>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--charcoal-500)', marginTop: '2px' }}>
                  ⛽ Fuel customer-managed · 250 km included / day
                </p>
              </div>

              <ul className="checklist">
                <li>Instant 2-minute digital KYC — no office visit</li>
                <li>Doorstep vehicle delivery anywhere in Kadapa</li>
                <li>24/7 Roadside Assistance &amp; FASTag-equipped</li>
                <li>₹15,000 Refundable Deposit OR Two-Wheeler collateral at Kadapa hub</li>
              </ul>

              <a
                href={`tel:${BUSINESS.phone.pavan}`}
                className="btn btn--brass btn--lg"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                📞 Call Pavan: {BUSINESS.phone.pavanDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 2. RENTAL PACKAGES & INTERACTIVE PRICING MATRIX ══ */}
      <section className="section" style={{ background: 'var(--obsidian-surface)' }} id="pricing">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Transparent Pricing — Zero Surprises</span>
            <h2>Choose Your Freedom Plan</h2>
            <div className="divider" />
            <p>
              Compare verified daily, weekend, weekly, and monthly rates for Executive Sedans and 7-Seater MPVs. Every plan includes full comprehensive insurance, active FASTag, and guaranteed vehicle sanitisation.
            </p>
          </div>

          <SelfDrivePricingMatrix />
        </div>
      </section>

      {/* ══ 2B. EXECUTIVE MONTHLY SUBSCRIPTIONS & RETENTION SECTION ══ */}
      <section className={`section ${styles.subscriptionSection}`} id="monthly-plans">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header">
            <span className={styles.subPill}>💎 Long-Term Self-Drive Membership</span>
            <h2 style={{ color: '#FFFFFF', fontSize: 'clamp(2rem, 3.8vw, 2.8rem)', letterSpacing: '-0.03em' }}>
              Drive Every Day. Pay Once a Month.
            </h2>
            <div className="divider divider--gold" />
            <p style={{ color: 'rgba(255, 255, 255, 0.85)', maxWidth: '700px', marginInline: 'auto', lineHeight: 1.8 }}>
              Your own car — without the EMI, the depreciation, or the maintenance bills. Whether you&apos;re an NRI back for a season, a corporate executive posted to Kadapa, or a family that simply loves road freedom — our monthly memberships deliver a pristine, fully insured vehicle at your door, for as little as <strong style={{ color: 'var(--brass-light)' }}>₹833 / day</strong>.
            </p>
          </div>

          {/* 3 Monthly Subscription Cards */}
          <div className={styles.subGrid}>
            {RATES.monthlySubscriptions.map((sub) => (
              <div key={sub.id} className={styles.subCard}>
                <span className={styles.subCardBadge}>{sub.badge}</span>
                <div className={styles.subCardTitle}>{sub.name}</div>
                <div className={styles.subCardModels}>{sub.models}</div>

                <div className={styles.subPriceBlock}>
                  <div className={styles.subPriceMain}>{sub.monthlyRate}</div>
                  <div className={styles.subPriceSub}>
                    <span>Effective: <strong>{sub.effectiveDaily}</strong></span>
                    <span className={styles.subSavingsBadge}>{sub.savings}</span>
                  </div>
                </div>

                <div className={styles.subKm}>
                  <span>🛣️</span> {sub.kmAllowance}
                </div>

                <ul className={styles.subPerksList}>
                  {sub.perks.map((p, pIndex) => (
                    <li key={pIndex}>
                      <span style={{ color: 'var(--brass-dark)', fontWeight: 900 }}>✓</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hi Pavan, I am interested in the ${sub.name} (${sub.monthlyRate}) monthly self-drive subscription in Kadapa.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                  style={{ width: '100%', justifyContent: 'center', marginTop: '12px' }}
                >
                  💬 Subscribe on WhatsApp
                </a>
              </div>
            ))}
          </div>

          {/* 4 Customer Retention Loyalty Privileges */}
          <div className={styles.subRetentionGrid}>
            <div className={styles.subRetentionCard}>
              <div className={styles.subRetentionIcon}>🛠️</div>
              <div className={styles.subRetentionTitle}>Zero Maintenance. Ever.</div>
              <div className={styles.subRetentionDesc}>
                Engine oil, brake servicing, tyre rotation — all managed by us. You only pay for the fuel you burn. Own the freedom, not the upkeep.
              </div>
            </div>

            <div className={styles.subRetentionCard}>
              <div className={styles.subRetentionIcon}>🔄</div>
              <div className={styles.subRetentionTitle}>Free Weekend MPV Upgrade</div>
              <div className={styles.subRetentionDesc}>
                Sedan members get one complimentary weekend upgrade to a 7-seater Ertiga every month — perfect for spontaneous family pilgrimages.
              </div>
            </div>

            <div className={styles.subRetentionCard}>
              <div className={styles.subRetentionIcon}>🎁</div>
              <div className={styles.subRetentionTitle}>Loyalty Rewards That Compound</div>
              <div className={styles.subRetentionDesc}>
                5% off on Month 2 renewal. 10% off from Month 3 onwards. The longer you stay, the better your rate gets — automatically.
              </div>
            </div>

            <div className={styles.subRetentionCard}>
              <div className={styles.subRetentionIcon}>🚗</div>
              <div className={styles.subRetentionTitle}>Standby Car — 2-Hour Guarantee</div>
              <div className={styles.subRetentionDesc}>
                If your vehicle ever needs scheduled maintenance, we deliver a ready replacement to your doorstep within 2 hours — no downtime, no excuses.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 3. VEHICLE FLEET SELECTION ══ */}
      <section className="section" style={{ background: 'var(--pearl-bg)' }} id="fleet">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">✦ Spotless Sanitized Fleet ✦</span>
            <h2>Select Your Self-Drive Vehicle</h2>
            <div className="divider" />
            <p>
              Every car is professionally serviced, deep-sanitized, and safety-inspected before every handover. What you see is strictly what you get — backed by written guarantees.
            </p>
          </div>

          <SelfDriveFleetShowcase />
        </div>
      </section>

      {/* ══ 4. HOW SELF DRIVE WORKS (4 EASY STEPS) ══ */}
      <section className="section" style={{ background: 'var(--obsidian-surface)' }}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Seamless Process</span>
            <h2>From Booking to Keys — in 4 Simple Steps</h2>
            <div className="divider" />
            <p>No lengthy paperwork. No confusing deposits. No office queues. Just your car, your schedule, your way.</p>
          </div>

          <div className={styles.stepsGrid}>
            {selfDriveSteps.map((s, i) => (
              <div key={i} className={styles.stepCard}>
                <div className={styles.stepNumber}>{s.step}</div>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 5. REQUIREMENTS & TERMS ══ */}
      <section className="section" style={{ background: 'var(--pearl-bg)' }}>
        <div className="container">
          <div className={styles.reqGrid}>
            <div className={styles.reqCard}>
              <h3 className={styles.reqCardTitle}>📋 Rental Requirements — Quick &amp; Simple</h3>
              <ul className="checklist">
                <li>Valid Indian Driving License (Original 4-wheeler license, min. 1 year old)</li>
                <li>Original Aadhaar Card / Passport for identity &amp; address proof</li>
                <li>Minimum driver age requirement of 21 years</li>
                <li>₹15,000 Refundable Security Deposit OR Two-Wheeler with original docs at our Kadapa hub (Full rent paid in advance at handover)</li>
              </ul>
            </div>

            <div className={styles.reqCard}>
              <h3 className={styles.reqCardTitle}>⛽ Fuel &amp; Usage Terms — Fully Transparent</h3>
              <ul className="checklist">
                <li>
                  <strong>Fuel is 100% Customer-Managed:</strong> Pay only for what you use with 0% fuel markup. Return at the same fuel gauge level.
                </li>
                <li>Inter-state travel permitted across Karnataka, Tamil Nadu, Telangana &amp; AP.</li>
                <li>Standard 250 km / day allowance. Extra mileage billed transparently at ₹10/km.</li>
                <li>Immediate security deposit refund upon vehicle return inspection.</li>
              </ul>
            </div>
          </div>

          <div style={{
            marginTop: '24px',
            background: 'rgba(11, 27, 61, 0.55)',
            border: '1px solid rgba(229, 192, 123, 0.28)',
            borderRadius: 'var(--r-xl)',
            padding: '18px 24px',
          }}>
            <div style={{ color: 'var(--brass-light)', fontWeight: 800, fontSize: '0.98rem', marginBottom: '6px' }}>
              🇮🇳 తెలుగులో ముఖ్య వివరాలు (Self-Drive Quick Guide)
            </div>
            <p style={{ margin: 0, color: 'var(--charcoal-300)', fontSize: '0.88rem', lineHeight: 1.65 }}>
              సెడాన్ కార్లు రోజుకు ₹1,499 నుండి, 7-సీటర్ మారుతి ఎర్టిగా ₹2,500/రోజుకు లభిస్తాయి (రోజుకు 250 కి.మీ ఉచితం).
              వాహనం తీసుకునే సమయంలో పూర్తి అద్దె అడ్వాన్స్ మరియు ₹15,000 రిఫండబుల్ సెక్యూరిటీ డిపాజిట్ (లేదా ఒరిజినల్ డాక్యుమెంట్లతో టూ-వీలర్ సెక్యూరిటీ) ఇవ్వాలి. ఫాస్టాగ్ మరియు ఫ్యూయల్ వినియోగదారులదే.
            </p>
          </div>

          <div style={{
            marginTop: '18px',
            background: 'var(--obsidian-surface)',
            border: '1px solid var(--brass-border)',
            borderRadius: 'var(--r-xl)',
            padding: '20px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px'
          }}>
            <div>
              <div style={{ color: 'var(--brass-light)', fontWeight: 800, fontSize: '1.05rem', marginBottom: '4px' }}>
                📄 Official Self-Drive Rental Agreement &amp; Vehicle Handover Terms
              </div>
              <div style={{ color: 'var(--charcoal-400)', fontSize: '0.88rem' }}>
                100% legal transparency under Motor Vehicles Act, 1988. Inspect our standard terms, FASTag policies, and A4 print checklist before booking.
              </div>
            </div>
            <Link
              href="/self-drive-agreement"
              className="btn btn--primary"
              style={{ padding: '10px 20px', fontSize: '0.88rem', textDecoration: 'none' }}
            >
              View Official Rental Agreement ↗
            </Link>
          </div>
        </div>
      </section>

      {/* ══ 6. DEDICATED BOOKING FORM & FAQ ══ */}
      <section className="section" style={{ background: 'var(--obsidian-surface)' }} id="booking">
        <div className="container">
          <div className={styles.heroGrid} style={{ alignItems: 'start' }}>
            {/* Left FAQ */}
            <div>
              <div className="section-header" style={{ textAlign: 'left', marginBottom: '32px' }}>
                <span className="eyebrow" style={{ display: 'inline-flex' }}>
                  Frequently Asked Questions
                </span>
                <h2>Everything You Need to Know</h2>
                <div className="divider divider--left" />
                <p style={{ color: 'var(--charcoal-600)', fontSize: '0.96rem' }}>Honest answers to the questions we hear every day.</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {selfDriveFaqs.map((faq, i) => (
                  <details
                    key={i}
                    style={{
                      background: 'var(--pearl-bg)',
                      border: '1px solid var(--pearl-border)',
                      borderRadius: 'var(--r-xl)',
                      padding: '18px 22px',
                    }}
                  >
                    <summary
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 800,
                        fontSize: '1.05rem',
                        color: 'var(--charcoal-900)',
                        cursor: 'pointer',
                        listStyle: 'none',
                      }}
                    >
                      {faq.q}
                    </summary>
                    <p style={{ marginTop: '12px', color: 'var(--charcoal-600)', fontSize: '0.94rem', lineHeight: 1.75 }}>
                      {faq.a}
                    </p>
                  </details>
                ))}
              </div>

              <div
                style={{
                  marginTop: '36px',
                  background: 'var(--brass-subtle)',
                  border: '1px solid var(--brass-border)',
                  borderRadius: 'var(--r-2xl)',
                  padding: '24px',
                }}
              >
                <h4 style={{ color: 'var(--charcoal-900)', fontSize: '1.15rem', fontWeight: 800, marginBottom: '8px' }}>
                  Ready to Hit the Road? Let&apos;s Talk.
                </h4>
                <p style={{ fontSize: '0.92rem', color: 'var(--charcoal-700)', marginBottom: '14px' }}>
                  Speak directly with Pavan for instant availability check and a custom rate for longer rentals or monthly memberships.
                </p>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <a href={`tel:${BUSINESS.phone.pavan}`} className="btn btn--primary btn--sm">
                    📞 Call {BUSINESS.phone.pavanDisplay}
                  </a>
                  <a
                    href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Hi Pavan, I want to book a self-drive car in Kadapa.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--white btn--sm"
                  >
                    💬 WhatsApp Us
                  </a>
                </div>
              </div>
            </div>

            {/* Right Interactive Booking Form */}
            <div style={{ position: 'sticky', top: 'calc(var(--header-h) + 24px)' }}>
              <BookingForm compact />
            </div>
          </div>
        </div>
      </section>

      {/* ══ GOOGLE MAPS HUB CARD FOR GMB CITATION & LOCAL PROXIMITY ══ */}
      <section style={{ padding: '0 0 60px', background: 'var(--obsidian-base)' }}>
        <div className="container">
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.95) 100%)',
              border: '1.5px solid rgba(212, 175, 55, 0.4)',
              borderRadius: 'var(--r-2xl)',
              padding: '32px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              boxShadow: '0 12px 36px rgba(0,0,0,0.35)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: 'rgba(212, 175, 55, 0.15)',
                    border: '1px solid rgba(212, 175, 55, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    flexShrink: 0,
                  }}
                >
                  📍
                </div>
                <div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      color: '#38BDF8',
                      marginBottom: '4px',
                    }}
                  >
                    <span>Verified Google Maps Location</span>
                  </div>
                  <h3 style={{ margin: 0, color: '#FFFFFF', fontSize: '1.3rem', fontWeight: 800, fontFamily: 'var(--font-display)' }}>
                    MANA Self Drive Cars — Kadapa Central Hub
                  </h3>
                  <p style={{ margin: '6px 0 0', color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.5 }}>
                    Main Road, Near Seven Roads Junction, Kadapa, Andhra Pradesh 516001
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <a
                  href="https://www.google.com/maps/place/MANA+Tours+%26+Travels+%7C+Kadapa/@14.4753307,78.8006914,14.5z/data=!4m14!1m7!3m6!1s0x4655d0c639a1eecf:0xb16ecf98c511b010!2sMANA+Tours+%26+Travels+%7C+Kadapa!8m2!3d14.4601018!4d78.6723772"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: '#4285F4',
                    color: '#FFFFFF',
                    padding: '10px 18px',
                    borderRadius: '9999px',
                    fontWeight: 700,
                    fontSize: '0.86rem',
                    textDecoration: 'none',
                    boxShadow: '0 4px 14px rgba(66, 133, 244, 0.4)',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  <span>Open in Google Maps ↗</span>
                </a>
                <a
                  href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Hi Pavan, I want to book a self-drive car in Kadapa. Please share current available cars.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: '#25D366',
                    color: '#FFFFFF',
                    padding: '10px 18px',
                    borderRadius: '9999px',
                    fontWeight: 700,
                    fontSize: '0.86rem',
                    textDecoration: 'none',
                    boxShadow: '0 4px 14px rgba(37, 211, 102, 0.35)',
                  }}
                >
                  <span>💬 Instant Car Availability</span>
                </a>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '14px',
                borderTop: '1px solid rgba(255,255,255,0.08)',
                paddingTop: '18px',
              }}
            >
              <div>
                <span style={{ color: '#FDE047', fontWeight: 800, fontSize: '0.92rem' }}>🚗 Doorstep Delivery</span>
                <p style={{ margin: '4px 0 0', color: '#94A3B8', fontSize: '0.82rem', lineHeight: 1.5 }}>
                  Anywhere in Kadapa (Bus Stand, Railway Station, RIMS, Yerramukkapalli).
                </p>
              </div>
              <div>
                <span style={{ color: '#38BDF8', fontWeight: 800, fontSize: '0.92rem' }}>⚡ 2-Minute Digital KYC</span>
                <p style={{ margin: '4px 0 0', color: '#94A3B8', fontSize: '0.82rem', lineHeight: 1.5 }}>
                  Valid Driving License &amp; Aadhaar Card verified over WhatsApp.
                </p>
              </div>
              <div>
                <span style={{ color: '#34D399', fontWeight: 800, fontSize: '0.92rem' }}>🕒 24/7 Handover Desk</span>
                <p style={{ margin: '4px 0 0', color: '#94A3B8', fontSize: '0.82rem', lineHeight: 1.5 }}>
                  Late night 3 AM and early morning self-drive handovers guaranteed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 5. GOOGLE BUSINESS REVIEWS & SELF-DRIVE TRUST ══ */}
      <GoogleReviews
        filterCategory="self-drive"
        title={<>Verified Self-Drive <span style={{ color: '#e8c97a' }}>Driver Reviews</span></>}
        subtitle="5.0 ★ Google reviews from travelers and road trippers who rented our premium self-drive cars in Kadapa."
      />

      <Footer />
      <WhatsAppButton />
    </>
  );
}
