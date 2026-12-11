'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BUSINESS, SERVICES, buildWhatsAppMessage } from '@/lib/constants';
import { trackFormSubmission } from '@/lib/analytics';
import styles from './BookingForm.module.css';

// Context-aware options per service
const SERVICE_OPTIONS = {
  'Self Drive': {
    tripTypes: [
      '🎁 First-Time Customer Deal: Flat ₹150 OFF on 1st Booking!',
      'Daily Rental (24 Hours) — ₹1,499',
      '3-Day Weekend — ₹4,199',
      'Weekly Plan (7 Days) + Free MANA T-Shirt! — ₹9,693 (Save ₹800)',
      'Monthly Plan (30 Days) + Free MANA T-Shirt! — ₹24,999',
    ],
    vehicles: [
      'Executive Sedan — ₹1,499/day (5 Seats)',
      'Mahindra XUV 3XO Black Edition — ₹1,999/day (5 Seats)',
      'Maruti Ertiga VXi MPV — ₹2,500/day (7 Seats)',
      'Toyota Innova Crysta — ₹2,999/day (7 Seats)',
    ],
    isSelfDrive: true,
    pickupLabel: 'Handover Location in Kadapa *',
    pickupPlaceholder: 'Kadapa Hub / Doorstep Address',
  },
  'Outstation Cabs': {
    tripTypes: ['One Way Intercity Drop', 'Round Trip Journey', 'Multi-City Tour'],
    vehicles: ['Executive Sedan', 'Ertiga (7 Seater)', 'Innova Crysta VIP', 'Tempo Traveller'],
    isSelfDrive: false,
    pickupLabel: 'Pickup Location *',
    pickupPlaceholder: 'Kadapa area / Bus Stand / Home',
    destinationLabel: 'Destination City *',
    destinationPlaceholder: 'e.g. Bangalore / Hyderabad / Chennai',
  },
  'Pilgrimage Tours': {
    tripTypes: [
      'Kadapa ↔ Tirumala Tirupati Darshan',
      'Kadapa ↔ Srisailam Jyotirlinga (2 Days)',
      'Kadapa ↔ Ahobilam Nava Narasimha',
      'Kadapa ↔ Mahanandi & Yaganti Circuit',
      'Custom Temple Circuit',
    ],
    vehicles: ['Executive Sedan', 'Ertiga (7 Seater)', 'Innova Crysta VIP', 'Tempo Traveller'],
    isSelfDrive: false,
    pickupLabel: 'Pickup Location *',
    pickupPlaceholder: 'Home / Hotel in Kadapa',
    destinationLabel: 'Sacred Temples *',
    destinationPlaceholder: 'e.g. Tirumala / Srisailam / Ahobilam',
  },
  'Airport Transfers': {
    tripTypes: [
      'Kadapa ↔ Tirupati Airport (TIR) — ₹2,499',
      'Kadapa → Bangalore Airport (BLR) — ₹5,999',
      'Kadapa → Hyderabad Airport (HYD) — ₹5,499',
      'Kadapa → Chennai Airport (MAA) — ₹5,799',
    ],
    vehicles: ['Executive Sedan', 'Ertiga (7 Seater)', 'Innova Crysta VIP'],
    isSelfDrive: false,
    pickupLabel: 'Pickup Address / Terminal *',
    pickupPlaceholder: 'Kadapa address / Airport Terminal',
    destinationLabel: 'Drop Airport / City *',
    destinationPlaceholder: 'e.g. Bangalore Airport KIAL',
  },
  'Local Cabs': {
    tripTypes: ['4 Hours / 40 km (₹999)', '8 Hours / 80 km (₹1,799)', 'Full Day City Package (12 hrs)'],
    vehicles: ['Executive Sedan', 'Ertiga (7 Seater)', 'Innova Crysta'],
    isSelfDrive: false,
    pickupLabel: 'Pickup Point *',
    pickupPlaceholder: 'Kadapa city area / Railway Station',
    destinationLabel: 'Places to Visit (Optional)',
    destinationPlaceholder: 'Local Kadapa city & heritage stops',
    hideReturn: true,
  },
  'Tour Packages': {
    tripTypes: [
      'Gandikota Grand Canyon Day Tour (₹2,799)',
      'Belum Caves Day Tour (₹2,499)',
      'Gandikota + Belum Caves Combo (₹3,299)',
      'Ooty Holiday Tour (3D/2N) — ₹12,499',
      'Goa Vacation Package (4D/3N) — ₹15,999',
    ],
    vehicles: ['Executive Sedan', 'Ertiga (7 Seater)', 'Innova Crysta', 'Tempo Traveller'],
    isSelfDrive: false,
    pickupLabel: 'Pickup Location *',
    pickupPlaceholder: 'Hotel / Home in Kadapa',
    destinationLabel: 'Tour Destination',
    destinationPlaceholder: 'Sightseeing as per package',
    hideDestination: true,
  },
  'Corporate Travel': {
    tripTypes: ['Executive Airport / Intercity Drop', 'Full Day Plant Visit (8 hrs)', 'Monthly Corporate Retainer'],
    vehicles: ['Toyota Innova Crysta (VIP)', 'Executive Sedan', 'Luxury Urbania'],
    isSelfDrive: false,
    pickupLabel: 'Company / Pickup Location *',
    pickupPlaceholder: 'Office / Industrial Area / Hotel',
    destinationLabel: 'Plant / Destination *',
    destinationPlaceholder: 'e.g. Hyderabad / Bangalore / Plant',
  },
  'Wedding & Events': {
    tripTypes: ['Decorated VIP Wedding Car (Full Day)', 'Multi-Car Baraat Fleet', 'Guest Shuttle Service'],
    vehicles: ['Decorated Innova Crysta (Luxury)', 'White Sedan Fleet', 'Tempo Traveller'],
    isSelfDrive: false,
    pickupLabel: 'Function Hall / Home *',
    pickupPlaceholder: 'Function Hall name / Kadapa address',
    destinationLabel: 'Reception Venue (Optional)',
    destinationPlaceholder: 'Reception / Convention Center',
  },
};

export default function BookingForm({ compact = false, defaultService = '' }) {
  const [form, setForm] = useState({
    service: defaultService || 'Self Drive',
    tripType: '🎁 First-Time Customer Deal: Flat ₹150 OFF on 1st Booking!',
    vehicleChoice: 'Mahindra XUV 3XO Black Edition — ₹1,999/day (5 Seats)',
    depositOption: '₹15,000 Refundable Deposit (UPI/Cash)',
    pickup: '',
    destination: '',
    date: '',
    returnDate: '',
    passengers: '4',
    name: '',
    phone: '',
    notes: '',
    tshirtSize: 'L',
  });

  const [submitted, setSubmitted] = useState(false);
  const [mode, setMode] = useState('book');
  const [partnerForm, setPartnerForm] = useState({
    ownerName: '',
    phone: '',
    vehicleModel: '',
    year: '2023',
    city: 'Kadapa City',
    driverMode: 'Own Driver / Driver-Cum-Owner',
  });
  const [partnerSubmitting, setPartnerSubmitting] = useState(false);
  const [partnerSubmitted, setPartnerSubmitted] = useState(false);
  const opts = SERVICE_OPTIONS[form.service] || SERVICE_OPTIONS['Self Drive'];

  // Keep tripType and vehicleChoice in sync when service changes
  useEffect(() => {
    if (opts) {
      setForm((prev) => ({
        ...prev,
        tripType: opts.tripTypes[0] || '',
        vehicleChoice: opts.vehicles[0] || '',
        destination: opts.isSelfDrive ? 'Return to Kadapa Hub (Self-Drive)' : (prev.destination === 'Return to Kadapa Hub (Self-Drive)' ? '' : prev.destination),
      }));
    }
  }, [form.service]);

  const set = (field, val) => setForm((prev) => ({ ...prev, [field]: val }));

  // Live Self-Drive fare calculator (based on vehicle + date span)
  const getSelfDriveDailyRate = (v = '') => {
    const lower = v.toLowerCase();
    if (lower.includes('crysta') || lower.includes('innova')) return 2999;
    if (lower.includes('ertiga')) return 2500;
    if (lower.includes('xuv') || lower.includes('3xo')) return 1999;
    return 1499;
  };

  const selfDriveEstimate = (() => {
    if (!opts.isSelfDrive) return null;
    const dailyRate = getSelfDriveDailyRate(form.vehicleChoice);
    let days = 1;
    if (form.date && form.returnDate) {
      const diffMs = new Date(form.returnDate).getTime() - new Date(form.date).getTime();
      const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
      if (Number.isFinite(diffDays) && diffDays >= 1) days = diffDays;
    } else if (form.tripType.includes('Weekly')) {
      days = 7;
    } else if (form.tripType.includes('Weekend')) {
      days = 3;
    } else if (form.tripType.includes('Monthly')) {
      days = 30;
    }
    const base = dailyRate * days;
    const isWelcome = form.tripType.includes('Flat ₹150 OFF') || form.tripType.includes('First-Time Customer');
    const discount = days >= 7 ? 800 : isWelcome ? 150 : 0;
    const netTotal = Math.max(0, base - discount);
    return { dailyRate, days, discount, netTotal };
  })();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.pickup) return;

    const finalDestination = opts.isSelfDrive ? 'Return to Kadapa Hub (Self-Drive)' : (form.destination || 'N/A');

    let promoOffer = null;
    let tshirtSizeToSend = null;
    if (opts.isSelfDrive) {
      if (form.tripType.includes('Flat ₹150 OFF') || form.tripType.includes('First-Time Customer') || form.tripType.includes('Pay 1 Day, Drive 2 Days')) {
        promoOffer = 'First-Time Customer Welcome Deal (Flat ₹150 OFF)';
      } else if (form.tripType.includes('Weekly') || form.tripType.includes('Monthly') || form.tripType.includes('T-Shirt')) {
        promoOffer = 'Weekly VIP Deal (Free Branded T-Shirt)';
        tshirtSizeToSend = `Size ${form.tshirtSize}`;
      }
    }

    const estLabel = selfDriveEstimate
      ? `₹${selfDriveEstimate.netTotal.toLocaleString('en-IN')} (${selfDriveEstimate.days}d × ₹${selfDriveEstimate.dailyRate.toLocaleString('en-IN')}${selfDriveEstimate.discount > 0 ? ` - ₹${selfDriveEstimate.discount} OFF` : ''})`
      : '';

    // 1. Analytics
    trackFormSubmission(form.service || 'General Booking', `${form.pickup} -> ${finalDestination}`);

    // 2. Silently sync lead to API / Google Sheet
    try {
      fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          destination: finalDestination,
          promoOffer,
          tshirtSize: tshirtSizeToSend,
          estimatedPrice: estLabel,
          notes: [form.notes, opts.isSelfDrive ? `Deposit: ${form.depositOption}` : ''].filter(Boolean).join(' | '),
          sourceUrl: typeof window !== 'undefined' ? window.location.pathname : '',
        }),
      }).catch(() => {});
    } catch {}

    // 3. Build & Open WhatsApp Message
    const url = buildWhatsAppMessage({
      service: form.service,
      tripType: form.tripType,
      promoOffer,
      tshirtSize: tshirtSizeToSend,
      vehicleChoice: form.vehicleChoice,
      estimatedPrice: estLabel,
      depositOption: opts.isSelfDrive ? form.depositOption : null,
      pickup: form.pickup,
      destination: finalDestination,
      date: form.date,
      returnDate: form.returnDate,
      passengers: opts.isSelfDrive ? form.vehicleChoice : `${form.passengers} Passengers`,
      name: form.name,
      phone: form.phone,
      notes: form.notes,
    });

    window.open(url, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const partnerYearNum = parseInt(partnerForm.year, 10) || 2023;
  const partnerTierLabel =
    partnerYearNum >= 2021
      ? 'TIER 1 · 70% Share (₹30k–₹65k/mo)'
      : partnerYearNum >= 2017
      ? 'TIER 2 · 65% On-Demand Share'
      : 'TIER 3 · DCO / Overflow Commission';

  const handlePartnerSubmit = async (e) => {
    e.preventDefault();
    if (!partnerForm.ownerName || !partnerForm.phone || !partnerForm.vehicleModel || partnerSubmitting) return;

    setPartnerSubmitting(true);
    trackFormSubmission('Hero Fleet Partner Quick Apply', `${partnerForm.vehicleModel} (${partnerForm.year})`);

    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: partnerForm.ownerName,
          phone: partnerForm.phone,
          service: 'Fleet Partner Attachment (Quick Apply)',
          tripType: partnerForm.driverMode,
          vehicleChoice: `${partnerForm.vehicleModel} (${partnerForm.year})`,
          pickup: `${partnerForm.vehicleModel} (${partnerForm.year}) — ${partnerForm.city}`,
          destination: partnerTierLabel,
          estimatedPrice: partnerTierLabel,
          notes: `Hero Quick Attach | City: ${partnerForm.city} | Mode: ${partnerForm.driverMode}`,
          sourceUrl: typeof window !== 'undefined' ? window.location.pathname : '/',
        }),
      });
    } catch {}

    const waText = [
      `*Quick Fleet Partner Attachment Inquiry — MANA Tours*`,
      `*Owner:* ${partnerForm.ownerName}`,
      `*Phone:* ${partnerForm.phone}`,
      `*Vehicle:* ${partnerForm.vehicleModel} (${partnerForm.year} Model)`,
      `*Base City:* ${partnerForm.city}`,
      `*Driver Mode:* ${partnerForm.driverMode}`,
      `*Eligible Tier:* ${partnerTierLabel}`,
    ].join('\n');

    setPartnerSubmitting(false);
    setPartnerSubmitted(true);
    window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(waText)}`, '_blank', 'noopener,noreferrer');
    setTimeout(() => setPartnerSubmitted(false), 6000);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <form
      className={`${styles.form} ${compact ? styles.compact : ''}`}
      onSubmit={mode === 'partner' && !compact ? handlePartnerSubmit : handleSubmit}
      id="booking-form"
    >
      {!compact && (
        <>
          <div className={styles.modeTabs} role="tablist" aria-label="Booking or Fleet Partner">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'book'}
              onClick={() => setMode('book')}
              className={`${styles.modeTabBtn} ${mode === 'book' ? styles.modeTabBtnActive : ''}`}
            >
              🚗 Book / Rent Car
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'partner'}
              onClick={() => setMode('partner')}
              className={`${styles.modeTabBtn} ${mode === 'partner' ? styles.modeTabBtnActive : ''}`}
            >
              🤝 Attach Car (70%)
            </button>
          </div>
          <div className={styles.formHeader}>
            <h3 className={styles.formTitle}>
              {mode === 'partner' ? 'Attach Your Car & Earn Monthly' : 'Book a Journey'}
            </h3>
            <p className={styles.formSubtitle}>
              {mode === 'partner'
                ? '70% Tier-1 revenue share • ₹0 joining fee • Monday UPI payouts'
                : 'Instant WhatsApp quote • Reliable travel with zero hidden costs'}
            </p>
          </div>
        </>
      )}

      {mode === 'partner' && !compact ? (
        <>
          <div className={styles.row2}>
            <div className="form-group">
              <label className="form-label">Car Make &amp; Model *</label>
              <input
                className="form-input"
                type="text"
                required
                placeholder="e.g. Ertiga / Verna / Dzire"
                value={partnerForm.vehicleModel}
                onChange={(e) => setPartnerForm((p) => ({ ...p, vehicleModel: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Model Year *</label>
              <select
                className="form-input"
                value={partnerForm.year}
                onChange={(e) => setPartnerForm((p) => ({ ...p, year: e.target.value }))}
              >
                {['2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015', '2014', '2013', '2012'].map((y) => (
                  <option key={y} value={y}>
                    {y} Model
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.row2}>
            <div className="form-group">
              <label className="form-label">Base City / Hub *</label>
              <select
                className="form-input"
                value={partnerForm.city}
                onChange={(e) => setPartnerForm((p) => ({ ...p, city: e.target.value }))}
              >
                <option value="Kadapa City">Kadapa City</option>
                <option value="Proddatur">Proddatur</option>
                <option value="Pulivendula">Pulivendula</option>
                <option value="Tirupati (AP03)">Tirupati / Chittoor (AP03)</option>
                <option value="Kurnool / Adoni">Kurnool / Adoni</option>
                <option value="Other AP / TS">Other AP / TS</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Driver Mode *</label>
              <select
                className="form-input"
                value={partnerForm.driverMode}
                onChange={(e) => setPartnerForm((p) => ({ ...p, driverMode: e.target.value }))}
              >
                <option value="Own Driver / Driver-Cum-Owner">Own Driver / DCO</option>
                <option value="Provide Car to MANA Hub">Attach to Hub (No Driver)</option>
              </select>
            </div>
          </div>

          <div className={styles.row2}>
            <div className="form-group">
              <label className="form-label">Owner Name *</label>
              <input
                className="form-input"
                type="text"
                required
                placeholder="Your full name"
                value={partnerForm.ownerName}
                onChange={(e) => setPartnerForm((p) => ({ ...p, ownerName: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Phone (WhatsApp) *</label>
              <input
                className="form-input"
                type="tel"
                required
                placeholder="+91 98857 XXXXX"
                value={partnerForm.phone}
                onChange={(e) => setPartnerForm((p) => ({ ...p, phone: e.target.value }))}
              />
            </div>
          </div>

          <div className={styles.partnerMiniTier}>
            <strong>Eligible Plan:</strong> {partnerTierLabel}
          </div>

          <button
            type="submit"
            disabled={partnerSubmitting}
            className={`btn btn--primary btn--lg ${styles.submitBtn}`}
            id="submit-hero-partner"
          >
            {partnerSubmitted ? '✅ Sent! Opening WhatsApp...' : partnerSubmitting ? 'Sending...' : '🚗 Submit Car for 70% Plan →'}
          </button>

          <Link href="/partner" className={styles.partnerFullLink}>
            Calculate Monthly Income &amp; Inspect Full Agreement →
          </Link>
        </>
      ) : (
        <>

      {/* Row 1: Service Type & Dynamic Trip / Duration */}
      <div className={styles.row2}>
        <div className="form-group">
          <label className="form-label">Service Type</label>
          <select
            className="form-input"
            value={form.service}
            onChange={(e) => set('service', e.target.value)}
          >
            {SERVICES.map((s) => (
              <option key={s.id} value={s.label}>
                {s.icon} {s.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">
            {opts.isSelfDrive ? 'Rental Duration' : 'Trip / Package Type'}
          </label>
          <select
            className="form-input"
            value={form.tripType}
            onChange={(e) => set('tripType', e.target.value)}
          >
            {opts.tripTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 🎁 Promo Dynamic Highlights */}
      {opts.isSelfDrive && (
        <div style={{
          background: 'linear-gradient(135deg, rgba(229,192,123,0.12) 0%, rgba(212,175,55,0.06) 100%)',
          border: '1px solid rgba(229,192,123,0.35)',
          borderRadius: '12px',
          padding: '10px 14px',
          marginBottom: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '8px'
        }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--brass-light)', fontWeight: 700 }}>
            ⚡ Want 1-Minute Doorstep Car Key Handover?
          </span>
          <Link
            href="/self-drive-kyc"
            style={{
              fontSize: '0.78rem',
              fontWeight: 800,
              color: 'var(--brass)',
              textDecoration: 'underline',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            Complete 2-Min Digital KYC ↗
          </Link>
        </div>
      )}

      {opts.isSelfDrive && (form.tripType.includes('Flat ₹150 OFF') || form.tripType.includes('First-Time Customer') || form.tripType.includes('Pay 1 Day, Drive 2 Days')) && (
        <div className={styles.promoAlertBox}>
          <span className={styles.pabIcon}>🎁</span>
          <div>
            <strong className={styles.pabTitle}>First-Time Customer Special Applied!</strong>
            <p className={styles.pabText}>
              Enjoy an instant <strong>Flat ₹150 OFF</strong> on your first booking with MANA Tours &amp; Travels! Valid for new customers across Kadapa.
            </p>
          </div>
        </div>
      )}

      {opts.isSelfDrive && (form.tripType.includes('Weekly') || form.tripType.includes('Monthly') || form.tripType.includes('T-Shirt')) && (
        <div className={styles.tshirtBox}>
          <div className={styles.tshirtHeader}>
            <span className={styles.tshirtIcon}>👕</span>
            <div>
              <strong className={styles.tshirtTitle}>Bonus Unlocked: Free MANA Branded Logo T-Shirt!</strong>
              <p className={styles.tshirtText}>Complimentary 100% premium cotton MANA Tours logo T-Shirt on 7+ day rentals.</p>
            </div>
          </div>
          <div className={styles.tshirtSizePicker}>
            <label className={styles.tshirtSizeLabel}>Choose Your T-Shirt Size:</label>
            <div className={styles.sizeOptions}>
              {['M', 'L', 'XL'].map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`${styles.sizeBtn} ${form.tshirtSize === size ? styles.sizeBtnActive : ''}`}
                  onClick={() => set('tshirtSize', size)}
                >
                  Size {size}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Row 2: Pickup & (Destination OR Vehicle Choice for Self Drive) */}
      <div className={styles.row2}>
        <div className="form-group">
          <label className="form-label">{opts.pickupLabel || 'Pickup Location *'}</label>
          <input
            className="form-input"
            type="text"
            required
            placeholder={opts.pickupPlaceholder || 'Kadapa area / Bus Stand'}
            value={form.pickup}
            onChange={(e) => set('pickup', e.target.value)}
          />
        </div>

        {opts.isSelfDrive ? (
          <div className="form-group">
            <label className="form-label">Vehicle Category</label>
            <select
              className="form-input"
              value={form.vehicleChoice}
              onChange={(e) => set('vehicleChoice', e.target.value)}
            >
              {opts.vehicles.map((v) => (
                <option key={v} value={v}>
                  🚗 {v}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="form-group">
            <label className="form-label">{opts.destinationLabel || 'Destination'}</label>
            <input
              className="form-input"
              type="text"
              placeholder={opts.destinationPlaceholder || 'e.g. Tirupati / Hyderabad'}
              value={form.destination}
              onChange={(e) => set('destination', e.target.value)}
            />
          </div>
        )}
      </div>

      {/* Row 3: Travel Date & Return Date (Clean 2-Col for Self Drive, 3-Col for Chauffeur) */}
      {opts.isSelfDrive ? (
        <div>
          <div className={styles.row2}>
            <div className="form-group">
              <label className="form-label">Start / Handover Date *</label>
              <input
                className="form-input"
                type="date"
                required
                min={today}
                value={form.date}
                onChange={(e) => set('date', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Return / Drop-off Date *</label>
              <input
                className="form-input"
                type="date"
                required
                min={form.date || today}
                value={form.returnDate}
                onChange={(e) => set('returnDate', e.target.value)}
              />
            </div>
          </div>
          <div className="form-group" style={{ marginTop: '10px' }}>
            <label className="form-label">Security Deposit Option (Returned Upon Safe Return)</label>
            <select
              className="form-input"
              value={form.depositOption}
              onChange={(e) => set('depositOption', e.target.value)}
            >
              <option value="₹15,000 Refundable Deposit (UPI/Cash)">
                💳 ₹15,000 Refundable Deposit (UPI / Cash)
              </option>
              <option value="Two-Wheeler + Original Docs at Kadapa Hub">
                🛵 Park Two-Wheeler + Original Docs at Kadapa Hub
              </option>
            </select>
          </div>
          {selfDriveEstimate && (
            <div style={{
              marginTop: '10px',
              padding: '10px 14px',
              borderRadius: '10px',
              background: 'rgba(201,168,76,0.1)',
              border: '1px solid rgba(201,168,76,0.3)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '8px',
              fontSize: '0.84rem',
            }}>
              <span style={{ color: '#e8c97a', fontWeight: 700 }}>
                Est. Rent ({selfDriveEstimate.days}d × ₹{selfDriveEstimate.dailyRate.toLocaleString('en-IN')}{selfDriveEstimate.discount > 0 ? ` − ₹${selfDriveEstimate.discount} OFF` : ''}):
              </span>
              <strong style={{ color: '#ffffff', fontSize: '1.02rem' }}>
                ₹{selfDriveEstimate.netTotal.toLocaleString('en-IN')} (Advance at Handover)
              </strong>
            </div>
          )}
          <div className={styles.fuelBadge}>
            <span>⛽ Customer-Managed Fuel (0% Markup)</span>
            <span>•</span>
            <span>₹15,000 Deposit or Two-Wheeler Security</span>
          </div>
        </div>
      ) : (
        <div className={opts.hideReturn ? styles.row2 : styles.row3}>
          <div className="form-group">
            <label className="form-label">Travel Date *</label>
            <input
              className="form-input"
              type="date"
              required
              min={today}
              value={form.date}
              onChange={(e) => set('date', e.target.value)}
            />
          </div>

          {!opts.hideReturn && (
            <div className="form-group">
              <label className="form-label">Return Date</label>
              <input
                className="form-input"
                type="date"
                min={form.date || today}
                value={form.returnDate}
                onChange={(e) => set('returnDate', e.target.value)}
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Passengers</label>
            <select
              className="form-input"
              value={form.passengers}
              onChange={(e) => set('passengers', e.target.value)}
            >
              {[1, 2, 3, 4, 5, 6, 7, '8+ Group'].map((n) => (
                <option key={n} value={n}>
                  {n} {typeof n === 'number' ? `Passenger${n > 1 ? 's' : ''}` : ''}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div className={styles.divider} />

      {/* Row 4: Name & Phone */}
      <div className={styles.row2}>
        <div className="form-group">
          <label className="form-label">Your Name *</label>
          <input
            className="form-input"
            type="text"
            required
            placeholder="Full name"
            value={form.name}
            onChange={(e) => set('name', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Phone Number (WhatsApp) *</label>
          <input
            className="form-input"
            type="tel"
            required
            placeholder="+91 99083 00718"
            value={form.phone}
            onChange={(e) => set('phone', e.target.value)}
          />
        </div>
      </div>

      {!compact && (
        <div className="form-group">
          <label className="form-label">Special Requirements (optional)</label>
          <input
            className="form-input"
            type="text"
            placeholder={
              opts.isSelfDrive
                ? 'e.g. Doorstep delivery address, preferred 9 AM pickup...'
                : 'e.g. Early morning 4 AM pickup, infant car seat, AC Crysta...'
            }
            value={form.notes}
            onChange={(e) => set('notes', e.target.value)}
          />
        </div>
      )}

      <button type="submit" className={`btn btn--primary btn--lg ${styles.submitBtn}`} id="submit-booking">
        {submitted ? '✅ Opening WhatsApp...' : '💬 Request Instant WhatsApp Quote'}
      </button>

      <p className={styles.submitNote}>
        Direct confirmation with 24/7 Helpdesk • Instant Support
      </p>
        </>
      )}
    </form>
  );
}
