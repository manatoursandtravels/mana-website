import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import BookingForm from '@/components/BookingForm';
import FareCalculator from '@/components/FareCalculator';
import SelfDriveFleetShowcase from '@/components/SelfDriveFleetShowcase';
import ReviewsMarquee from '@/components/ReviewsMarquee';
import YouTubeChannel from '@/components/YouTubeChannel';
import { BUSINESS } from '@/lib/constants';
import styles from './page.module.css';

export const metadata = {
  title: 'MANA Tours & Travels Kadapa | #1 Car Travels in Kadapa & Self-Drive SUVs',
  description:
    'Book MANA Tours & Travels — #1 car travels in Kadapa & self-drive car rentals. Rent the Black Mahindra XUV 3XO SUV, Ertiga VXi (₹2,500/d) & Sedans from ₹1,499/day with 0% fuel markup, or book Adoni, Tirupati, Bangalore & Hyderabad cabs. Call +91 99083 00718.',
  keywords: [
    'car travels in kadapa',
    'mana',
    'mana tours and travels kadapa',
    'self drive cars in kadapa',
    'adoni to kadapa rental car price',
    'car rental kadapa',
    'cab service in kadapa',
    'taxi service in kadapa',
    'kadapa to tirupati cab',
    'kadapa to bangalore airport taxi',
    'mahindra xuv 3xo on rent in kadapa',
    'gandikota tour from kadapa',
    'innova crysta rental kadapa',
    'best travels in kadapa',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'MANA Tours & Travels Kadapa — Every Journey, A New Experience',
    description:
      'Premier cab, self-drive rentals and holiday tour packages from Kadapa, Andhra Pradesh. 5.0★ Google Rated. Call +91 99083 00718.',
    url: 'https://www.manatoursandtravels.com',
    siteName: 'MANA Tours & Travels Kadapa',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/hero-car.jpg',
        width: 1200,
        height: 630,
        alt: 'MANA Tours & Travels Kadapa Premium Fleet - Black Mahindra XUV 3XO SUV and Toyota Innova Crysta',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MANA Tours & Travels Kadapa — #1 Cab & Self-Drive Service',
    description: 'Premier cab, self-drive car rentals & holiday tour packages from Kadapa.',
    images: ['/images/hero-car.jpg'],
  },
};

const heroMetrics = [
  { num: '₹1,499', label: 'Self-Drive / Day', sub: 'Sedans · XUV 3XO · Ertiga' },
  { num: '2 Min', label: 'Digital KYC', sub: 'Paperless DL & Aadhaar' },
  { num: '0%', label: 'Fuel Markup', sub: '100% Customer-Managed' },
  { num: '24/7', label: 'Kadapa Dispatch', sub: 'Doorstep Key Handover' },
];

const tourPackages = [
  {
    id: 'tirupati-darshan',
    name: 'Tirupati Balaji VIP Darshan',
    sub: 'Sri Venkateswara Swamy Temple · Same-Day Return',
    tag: 'PILGRIMAGE',
    duration: '12–14 Hours',
    km: '~250 km',
    img: '/images/tirupati.jpg',
    price: 'From ₹2,099',
    priceSub: 'AC Sedan / Innova · Ghat-experienced driver',
    inclusions: ['Alipiri & Tirumala Ghat Route', 'Doorstep Pickup in Kadapa', 'Zero Hidden Surcharges'],
    href: '/routes/kadapa-tirupati-cab',
    waText: 'Hi Pavan, I want to book the Tirupati Balaji Temple Tour Package from Kadapa.',
  },
  {
    id: 'gandikota-canyon',
    name: 'Gandikota Canyon & Fort',
    sub: 'Grand Canyon of India · Penna Gorge Sunset',
    tag: 'DAY EXPEDITION',
    duration: 'Full Day',
    km: '~120 km',
    img: '/images/gandikota.jpg',
    price: 'Best Day Rate',
    priceSub: 'Private AC vehicle with flexible stops',
    inclusions: ['Gandikota Gorge & Fort', 'Penna Sunset Viewpoint', 'Doorstep Pickup & Return'],
    href: '/routes/kadapa-gandikota-tour',
    waText: 'Hi Pavan, I want to enquire about the Gandikota Day Tour Package.',
  },
  {
    id: 'belum-caves',
    name: 'Belum Caves Heritage Trail',
    sub: 'India’s Second-Largest Limestone Cave System',
    tag: 'HERITAGE',
    duration: '1 Day',
    km: '~110 km',
    img: '/images/belum-caves.jpg',
    price: 'Custom Day Rate',
    priceSub: 'Ideal combo with Gandikota Fort',
    inclusions: ['Gandikota + Belum Combo Ready', 'Sanitized AC Cabin', 'Local Chauffeur Guide'],
    href: '/routes/kadapa-belum-caves',
    waText: 'Hi Pavan, I want to enquire about the Belum Caves & Gandikota Tour Package.',
  },
  {
    id: 'srisailam-yatra',
    name: 'Horsley Hills & Ahobilam Ghat',
    sub: 'Cool Andhra Hill Retreat & Nava Narasimha Shrines',
    tag: 'HILL & TEMPLE',
    duration: '1–2 Days',
    km: '~185 km',
    img: '/images/horsley-hills.jpg',
    price: 'Call for Best Fare',
    priceSub: 'Ghat-seasoned chauffeur & AC fleet',
    inclusions: ['Upper & Lower Temple / Hills', 'Flexible Darshan Timings', 'Clean Sanitized Fleet'],
    href: '/services/pilgrimage-tours',
    waText: 'Hi Pavan, I want to book a cab for Horsley Hills / Ahobilam from Kadapa.',
  },
  {
    id: 'ooty-nilgiris',
    name: 'Ooty & Nilgiri Hills Escape',
    sub: 'Queen of Hill Stations · Tea Estates & Coonoor',
    tag: 'HILL HOLIDAY',
    duration: '3 Days / 2 Nights',
    km: '~560 km',
    img: '/images/ooty.jpg',
    price: 'Custom Package',
    priceSub: 'Executive Sedan / Innova Crysta',
    inclusions: ['Botanical Gardens & Doddabetta', 'Coonoor Scenic Ghat Drive', 'Inter-State Permits Included'],
    href: '/routes/kadapa-ooty-tour',
    waText: 'Hi Pavan, I want to plan the 3D/2N Ooty Nilgiris Holiday Package from Kadapa.',
  },
  {
    id: 'goa-coastal',
    name: 'Goa Coastal Heritage Tour',
    sub: 'North & South Beaches, Forts & Old Goa',
    tag: 'COASTAL',
    duration: '4 Days / 3 Nights',
    km: '~620 km',
    img: '/images/goa.jpg',
    price: 'Custom Package',
    priceSub: 'Highway luxury MPV & sedan fleet',
    inclusions: ['North & South Goa Sightseeing', 'Spacious Luggage Capacity', 'Complete Highway Permits'],
    href: '/routes/kadapa-goa-tour',
    waText: 'Hi Pavan, I want to plan the 4D/3N Goa Holiday Package from Kadapa.',
  },
];

const serviceDirectory = [
  { num: '01', id: 'self-drive', label: 'Self Drive Cars', tag: 'From ₹1,499/d', href: '/services/self-drive', desc: 'Stealth Black XUV 3XO, Ertiga VXi (₹2,500/d) & sedans with 2-min KYC and doorstep handover.' },
  { num: '02', id: 'outstation-cabs', label: 'Outstation Cabs', tag: 'Intercity', href: '/services/outstation-cabs', desc: 'One-way and round-trip highway travel across AP, Telangana, Karnataka & Tamil Nadu.' },
  { num: '03', id: 'airport-transfers', label: 'Airport Transfers', tag: 'BLR · HYD · TIR', href: '/services/airport-transfers', desc: 'Fixed-fare 24/7 pickups and drops with flight buffer to Bangalore, Hyderabad & Tirupati.' },
  { num: '04', id: 'pilgrimage-tours', label: 'Pilgrimage Tours', tag: 'Darshan Ready', href: '/services/pilgrimage-tours', desc: 'Tirupati Balaji, Srisailam, Ahobilam & Mahanandi circuits with experienced ghat drivers.' },
  { num: '05', id: 'local-cabs', label: 'Local City Cabs', tag: '4hr / 8hr Slabs', href: '/services/local-cabs', desc: 'Hourly Kadapa city packages with chilled AC, fuel, and courteous chauffeur included.' },
  { num: '06', id: 'tour-packages', label: 'Holiday Packages', tag: 'Curated', href: '/services/tour-packages', desc: 'Gandikota Canyon, Belum Caves, Horsley Hills, Ooty & Goa family itineraries.' },
  { num: '07', id: 'corporate-travel', label: 'Corporate Travel', tag: 'GST Invoices', href: '/services/corporate-travel', desc: 'Executive Innova Crystas, monthly corporate retainers, and A4 GST-ready billing.' },
  { num: '08', id: 'local-sightseeing', label: 'Kadapa Heritage', tag: 'City Tours', href: '/services/local-sightseeing', desc: 'Ameen Peer Dargah, Pushpagiri, Devuni Kadapa & regional cultural tours.' },
  { num: '09', id: 'wedding-travel', label: 'Wedding & Events', tag: 'VIP Fleet', href: '/services/wedding-travel', desc: 'Decorated luxury sedans, Innova Crystas & guest shuttles for weddings in Kadapa.' },
];

const pillars = [
  { num: '01', title: 'Verified & Insured Fleet', desc: 'Every vehicle holds valid commercial insurance, active FASTag, and passes pre-trip safety inspection.' },
  { num: '02', title: 'Punctual Chauffeur Dispatch', desc: 'Drivers arrive ahead of pickup schedule with live status coordination — ideal for early flights.' },
  { num: '03', title: 'Zero Hidden Surcharges', desc: 'Upfront written quotes, transparent ₹15,000 or 2-wheeler deposit rules, and 0% fuel markup.' },
  { num: '04', title: 'Owner-Led Accountability', desc: 'Managed directly by Pavan & Helpdesk in Kadapa — real human responsibility, never an automated queue.' },
  { num: '05', title: 'Rayalaseema Route Mastery', desc: 'Deep familiarity with Tirumala ghats, Gandikota trails, and BLR/HYD express corridors.' },
  { num: '06', title: '60-Second Paperless Desk', desc: '2-minute digital KYC pass, instant A4 printable agreements, and direct WhatsApp confirmation.' },
];

export default function HomePage() {
  return (
    <>
      <Header />

      {/* ══ 1. EDITORIAL HERO ══ */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <Image
            src="/images/hero-car.jpg"
            alt="MANA Tours and Travels Kadapa luxury fleet — Stealth Black Mahindra XUV 3XO SUV and Toyota Innova Crysta"
            fill
            priority
            quality={95}
            style={{ objectFit: 'cover', objectPosition: 'center 45%' }}
          />
          <div className={styles.heroBgOverlay} />
        </div>

        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroContent}>
            <a href="#self-drive-fleet" className={styles.heroPill}>
              <span className={styles.pillHighlight}>5.0 ★ Google Rated</span>
              <span className={styles.pillDivider}>/</span>
              <span className={styles.pillSub}>Kadapa, Andhra Pradesh</span>
            </a>

            <h1 className={styles.heroH1}>
              <span className={styles.heroH1Line1}>Drive Kadapa.</span>
              <br />
              <span className={styles.heroH1Serif}>On Your Own Terms.</span>
            </h1>

            <p className={styles.heroP}>
              Rated 5.0 ★ for car travels in Kadapa — self-drive SUVs, 7-seater Ertigas, and executive chauffeur cabs across Rayalaseema (Adoni, Kurnool, Tirupati, BLR &amp; HYD). Zero fuel markup and 2-minute digital KYC.
            </p>

            <div className={styles.heroCtas}>
              <a href="#self-drive-fleet" className="btn btn--primary btn--lg" id="hero-book">
                Explore Self-Drive Fleet
              </a>
              <a
                href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Hi Pavan, I want to rent a self-drive car or book a cab in Kadapa.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.heroWaBtn}
                id="hero-wa"
              >
                WhatsApp Concierge
              </a>
            </div>

            <div className={styles.heroContacts}>
              <a href={`tel:${BUSINESS.phone.pavan}`} className={styles.heroContact} id="hero-pavan">
                <div className={styles.heroContactInfo}>
                  <div className={styles.heroContactName}>Pavan · Fleet &amp; Self-Drive</div>
                  <div className={styles.heroContactNum}>{BUSINESS.phone.pavanDisplay}</div>
                </div>
              </a>
              <div className={styles.heroContactDivider} />
              <a href={`tel:${BUSINESS.phone.jyothi}`} className={styles.heroContact} id="hero-helpdesk">
                <div className={styles.heroContactInfo}>
                  <div className={styles.heroContactName}>Helpdesk · 24/7 Outstation</div>
                  <div className={styles.heroContactNum}>{BUSINESS.phone.jyothiDisplay}</div>
                </div>
              </a>
            </div>
          </div>

          <div className={styles.heroFormWrap}>
            <BookingForm />
          </div>
        </div>

        {/* Clean Architectural Telemetry Bar */}
        <div className={styles.statsBar}>
          <div className="container">
            <div className={styles.statsGrid}>
              {heroMetrics.map((m, i) => (
                <div key={i} className={styles.statItem}>
                  <div className={styles.statNum}>{m.num}</div>
                  <div className={styles.statLabel}>{m.label}</div>
                  <div className={styles.statSub}>{m.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 2. FLAGSHIP SELF-DRIVE SHOWROOM ══ */}
      <section className={`section ${styles.selfDriveCoreSection}`} id="self-drive-fleet">
        <div className="container">
          <div className={styles.editorialHeader}>
            <div>
              <span className="eyebrow">01 · Self-Drive Showroom</span>
              <h2>Drive What You Love in Kadapa</h2>
            </div>
            <p className={styles.editorialLead}>
              Sanitized, commercially insured vehicles ready for doorstep handover. ₹15,000 refundable deposit or two-wheeler collateral, customer-managed fuel with zero markup.
            </p>
          </div>

          <SelfDriveFleetShowcase />

          <div className={styles.selfDriveTrustGrid}>
            <div className={styles.sdtCard}>
              <span className={styles.sdtCode}>01 / FUEL</span>
              <h3 className={styles.sdtTitle}>0% Fuel Markup</h3>
              <p className={styles.sdtDesc}>Receive the car at recorded fuel level and return at the same bar — zero inflated fuel charges.</p>
            </div>
            <div className={styles.sdtCard}>
              <span className={styles.sdtCode}>02 / KYC</span>
              <h3 className={styles.sdtTitle}>2-Min Digital Approval</h3>
              <p className={styles.sdtDesc}>Upload original Driving Licence &amp; Aadhaar online for instant verified handover.</p>
            </div>
            <div className={styles.sdtCard}>
              <span className={styles.sdtCode}>03 / COVER</span>
              <h3 className={styles.sdtTitle}>Commercial Permits &amp; RSA</h3>
              <p className={styles.sdtDesc}>Active FASTag, valid insurance, and 24/7 roadside support across AP, TS, KA &amp; TN.</p>
            </div>
            <div className={styles.sdtCard}>
              <span className={styles.sdtCode}>04 / HANDOVER</span>
              <h3 className={styles.sdtTitle}>Doorstep Key Delivery</h3>
              <p className={styles.sdtDesc}>Clean vehicle delivered directly to your home, railway station, or hotel in Kadapa.</p>
            </div>
          </div>

          <div className={styles.multiDayBanner}>
            <div className={styles.mdbLeft}>
              <span className={styles.mdbBadge}>Extended Savings</span>
              <h3 className={styles.mdbTitle}>Multi-Day &amp; Monthly Self-Drive Plans</h3>
              <p className={styles.mdbDesc}>Save flat ₹800 on 7-day bookings (includes a complimentary MANA polo) or lock monthly subscriptions from ₹24,999.</p>
            </div>
            <div className={styles.mdbRight}>
              <div className={styles.mdbPlans}>
                <div className={styles.mdbPlanItem}>
                  <span className={styles.mdbPlanDuration}>3-Day Weekend</span>
                  <span className={styles.mdbPlanPrice}>from ₹4,199</span>
                </div>
                <div className={styles.mdbPlanItem}>
                  <span className={styles.mdbPlanDuration}>7-Day Weekly</span>
                  <span className={styles.mdbPlanPrice}>from ₹9,693</span>
                </div>
                <div className={styles.mdbPlanItem}>
                  <span className={styles.mdbPlanDuration}>30-Day Monthly</span>
                  <span className={styles.mdbPlanPrice}>from ₹24,999</span>
                </div>
              </div>
              <Link href="/services/self-drive" className="btn btn--primary">
                View Full Tariff Matrix
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 3. CURATED TOUR PACKAGES (DISTINCT PHOTOGRAPHY) ══ */}
      <section className={`section ${styles.packagesSection}`} id="tour-packages">
        <div className="container">
          <div className={styles.editorialHeader}>
            <div>
              <span className="eyebrow">02 · Chauffeur Tours &amp; Pilgrimages</span>
              <h2>Signature Routes from Kadapa</h2>
            </div>
            <p className={styles.editorialLead}>
              Prefer to relax in the back seat? Explore sacred South India temples, dramatic canyons, and hill retreats with seasoned local chauffeurs.
            </p>
          </div>

          <div className={styles.packagesGrid}>
            {tourPackages.map((pkg) => (
              <div key={pkg.id} className={styles.pkgCard}>
                <div className={styles.pkgImgWrap}>
                  <Image
                    src={pkg.img}
                    alt={pkg.name}
                    fill
                    quality={85}
                    className={styles.pkgImg}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className={styles.pkgImgOverlay} />
                  <div className={styles.pkgTopBadges}>
                    <span className={styles.pkgTagBadge}>{pkg.tag}</span>
                    <span className={styles.pkgDurationBadge}>{pkg.duration}</span>
                  </div>
                  <span className={styles.pkgBottomBadge}>{pkg.km}</span>
                </div>

                <div className={styles.pkgBody}>
                  <div>
                    <h3 className={styles.pkgTitle}>{pkg.name}</h3>
                    <p className={styles.pkgSub}>{pkg.sub}</p>
                  </div>

                  <div className={styles.pkgInclusions}>
                    {pkg.inclusions.map((inc, idx) => (
                      <div key={idx} className={styles.pkgIncItem}>
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>

                  <div className={styles.pkgPriceRow}>
                    <span className={styles.pkgPrice}>{pkg.price}</span>
                    <span className={styles.pkgPriceSub}>{pkg.priceSub}</span>
                  </div>

                  <div className={styles.pkgActions}>
                    <a
                      href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(pkg.waText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.pkgWaBtn}
                    >
                      <span>WhatsApp</span>
                    </a>
                    <Link href={pkg.href} className={styles.pkgBookBtn}>
                      <span>View Route →</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 4. ARCHITECTURAL SERVICES DIRECTORY ══ */}
      <section className={`section ${styles.servicesSection}`}>
        <div className="container">
          <div className={styles.editorialHeader}>
            <div>
              <span className="eyebrow">03 · Mobility Directory</span>
              <h2>Every Journey, Structured Around You</h2>
            </div>
            <p className={styles.editorialLead}>
              Nine specialized travel verticals operating 24/7 out of Kadapa — from hourly city runs to GST-billed corporate retainers.
            </p>
          </div>

          <div className={styles.servicesGrid}>
            {serviceDirectory.map((s) => (
              <Link key={s.id} href={s.href} className={styles.dirCard} id={`service-${s.id}`}>
                <div className={styles.dirTop}>
                  <span className={styles.dirNum}>{s.num}</span>
                  <span className={styles.dirTag}>{s.tag}</span>
                </div>
                <h3 className={styles.dirTitle}>{s.label}</h3>
                <p className={styles.dirDesc}>{s.desc}</p>
                <div className={styles.dirFoot}>
                  <span>Explore Service</span>
                  <span aria-hidden="true">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 5. INTERACTIVE ROUTE & FARE ESTIMATOR ══ */}
      <section className={`section ${styles.ratesSection}`}>
        <div className="container">
          <div className={styles.editorialHeader}>
            <div>
              <span className="eyebrow">04 · Fare &amp; Route Planner</span>
              <h2>Plan Your Trip in English or తెలుగు</h2>
            </div>
            <p className={styles.editorialLead}>
              Select your destination, trip type, and seating capacity to send an instant quote request to our Kadapa dispatch desk.
            </p>
          </div>

          <FareCalculator />
        </div>
      </section>

      {/* ══ 6. VERIFIED GOOGLE REVIEWS ══ */}
      <ReviewsMarquee />

      {/* ══ 7. THE MANA STANDARD ══ */}
      <section className={`section ${styles.whySection}`}>
        <div className="container">
          <div className={styles.editorialHeader}>
            <div>
              <span className="eyebrow">05 · Operating Standards</span>
              <h2>Why Travellers Trust MANA</h2>
            </div>
            <p className={styles.editorialLead}>
              Built in Kadapa on punctual arrivals, honest billing, and owner-level accountability.
            </p>
          </div>

          <div className={styles.whyGrid}>
            {pillars.map((item) => (
              <div key={item.num} className={styles.whyCard}>
                <span className={styles.whyNum}>{item.num}</span>
                <h3 className={styles.whyTitle}>{item.title}</h3>
                <p className={styles.whyDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 8. FLEET PARTNER SPLIT BANNER ══ */}
      <section className={styles.partnerBanner}>
        <div className={styles.partnerBannerBg} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className={styles.partnerInner}>
            <div className={styles.partnerLeft}>
              <span className={styles.partnerPill}>Fleet Partnerships</span>
              <h2 className={styles.partnerH2}>Own a Car in Kadapa? Attach With MANA.</h2>
              <p className={styles.partnerP}>
                Join our transparent partner network with up to 70% net revenue share on late-model fleets, written legal agreements, and Monday weekly UPI settlements.
              </p>
              <ul className={styles.partnerChecks}>
                <li>Zero joining fee or hidden platform deductions</li>
                <li>Tiered plans for new cars (70/30) and DCO overflow vehicles</li>
                <li>Weekly digital statements &amp; 24/7 GPS visibility</li>
              </ul>
            </div>
            <div className={styles.partnerRight}>
              <Link href="/partner" className="btn btn--primary btn--xl" id="partner-cta">
                Apply as Fleet Partner
              </Link>
              <p className={styles.partnerContact}>
                Direct Fleet Desk: <a href={`tel:${BUSINESS.phone.pavan}`}>{BUSINESS.phone.pavanDisplay}</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <YouTubeChannel />

      {/* ══ 9. CONCIERGE DISPATCH & DIRECT CHECK-IN ══ */}
      <section className={`section ${styles.bookingSection}`} id="booking-section">
        <div className="container">
          <div className={styles.conciergeCard}>
            <div className={styles.conciergeLeft}>
              <span className="eyebrow">24/7 Kadapa Dispatch</span>
              <h2>Ready to Roll? Lock Your Car in 60 Seconds.</h2>
              <p className={styles.conciergeSub}>
                Complete our instant 2-minute digital KYC for doorstep key handover, or speak directly with Pavan or Helpdesk for custom outstation quotes.
              </p>
              <div className={styles.conciergeActions}>
                <Link href="/self-drive-kyc" className="btn btn--primary btn--lg">
                  Start 2-Min Digital KYC
                </Link>
                <a href="#booking-form" className="btn btn--ghost btn--lg">
                  Open Quick Booking Form ↑
                </a>
              </div>
            </div>

            <div className={styles.bookingCallBox}>
              <p className={styles.bookingCallTitle}>Direct Kadapa Desks</p>
              <a href={`tel:${BUSINESS.phone.pavan}`} className={styles.bookingPhone}>
                <span>{BUSINESS.phone.pavanDisplay}</span>
                <small>Pavan · Self-Drive &amp; Fleet</small>
              </a>
              <a href={`tel:${BUSINESS.phone.jyothi}`} className={styles.bookingPhone}>
                <span>{BUSINESS.phone.jyothiDisplay}</span>
                <small>Helpdesk · Outstation &amp; Airports</small>
              </a>
              <Link href="/self-drive-agreement" className={styles.agreementTextLink}>
                Review Official Rental Agreement &amp; Handover Terms →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
