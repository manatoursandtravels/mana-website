'use client';

import { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { BUSINESS } from '@/lib/constants';
import styles from './invoice.module.css';

function toNum(val) {
  const n = Number(String(val ?? '').replace(/[^0-9.-]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

function formatInr(amount) {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function InvoiceContent() {
  const searchParams = useSearchParams();
  const initialMode = searchParams.get('mode') || 'invoice'; // invoice | dutyslip | partner

  const [mode, setMode] = useState(
    initialMode === 'receipt' ? 'invoice' : initialMode
  );
  const [showEditor, setShowEditor] = useState(true);

  const todayDisplay = useMemo(() => new Date().toLocaleDateString('en-GB'), []);
  const defaultInvNo = useMemo(() => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `MANA/${y}${m}${day}/01`;
  }, []);

  const [bill, setBill] = useState({
    docNo: searchParams.get('ref') || defaultInvNo,
    date: searchParams.get('date') || todayDisplay,
    customerName: searchParams.get('name') || '',
    customerPhone: searchParams.get('phone') || '',
    pickupAddress: searchParams.get('pickup') || 'Kadapa City',
    route: searchParams.get('route') || 'Kadapa Self-Drive / Outstation',
    serviceType: searchParams.get('service') || 'Self-Drive Rental',
    vehicleModel: searchParams.get('car') || 'Maruti Suzuki Ertiga VXi (7-Seater)',
    regNumber: searchParams.get('reg') || '',
    driverName: 'Self-Drive / Authorized Chauffeur',
    driverPhone: BUSINESS.phone.pavanDisplay,
    startKm: searchParams.get('km') || '0',
    endKm: searchParams.get('endKm') || '0',
    includedKm: '500',
    extraKmRate: '13',
    days: '2',
    dailyRate: '2500',
    tollsFastag: '0',
    driverBattaPermit: '0',
    discount: '0',
    advancePaid: '0',
    depositStatus: '₹15,000 Refundable / 2-Wheeler Security',
    // Partner Settlement fields
    partnerOwner: 'Smt. Tiruvayipati Sri Lakshmi Devi',
    partnerAgreementRef: 'MANA/VAP/2026-27/001',
    partnerSharePercent: '70',
    partnerDeductions: '0',
    partnerTripsSummary: 'Weekend Self-Drive & Outstation Deployments',
  });

  const updateField = (key, val) => {
    setBill((prev) => ({ ...prev, [key]: val }));
  };

  // Calculations
  const startKmNum = toNum(bill.startKm);
  const endKmNum = toNum(bill.endKm);
  const totalKmRun = endKmNum > startKmNum ? endKmNum - startKmNum : 0;
  const includedKmNum = toNum(bill.includedKm);
  const extraKm = totalKmRun > includedKmNum ? totalKmRun - includedKmNum : 0;
  const extraKmCharge = extraKm * toNum(bill.extraKmRate);

  const baseRent = toNum(bill.days) * toNum(bill.dailyRate);
  const tolls = toNum(bill.tollsFastag);
  const battaPermit = toNum(bill.driverBattaPermit);
  const discount = toNum(bill.discount);
  const advancePaid = toNum(bill.advancePaid);

  const grossTotal = Math.max(0, baseRent + extraKmCharge + tolls + battaPermit - discount);
  const balanceDue = grossTotal - advancePaid;

  // Partner settlement calc
  const partnerSharePct = toNum(bill.partnerSharePercent) || 70;
  const partnerGrossRental = baseRent + extraKmCharge;
  const ownerGrossShare = Math.round((partnerGrossRental * partnerSharePct) / 100);
  const operatorMgmtFee = partnerGrossRental - ownerGrossShare;
  const netPartnerPayout = Math.max(0, ownerGrossShare - toNum(bill.partnerDeductions));

  const upiPayLink = `upi://pay?pa=9908300718@upi&pn=${encodeURIComponent(
    'MANA Tours and Travels'
  )}&am=${Math.max(0, balanceDue)}&cu=INR&tn=${encodeURIComponent(`Bill ${bill.docNo}`)}`;

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const handleWhatsAppShare = () => {
    const cleanPhone = bill.customerPhone.replace(/\D/g, '');
    const target = cleanPhone.length >= 10 ? `91${cleanPhone.slice(-10)}` : '';
    let message = '';

    if (mode === 'partner') {
      message =
        `*MANA TOURS & TRAVELS — PARTNER PAYOUT STATEMENT*\n` +
        `Ref: ${bill.docNo} | Date: ${bill.date}\n` +
        `Owner: ${bill.partnerOwner}\n` +
        `Vehicle: ${bill.vehicleModel}\n` +
        `----------------------------------------\n` +
        `Gross Rental Pool: ${formatInr(partnerGrossRental)}\n` +
        `Owner Share (${partnerSharePct}%): ${formatInr(ownerGrossShare)}\n` +
        `Adjustments/Service: -${formatInr(toNum(bill.partnerDeductions))}\n` +
        `*Net Weekly Payout: ${formatInr(netPartnerPayout)}*\n` +
        `Settled via UPI / Bank NEFT. Thank you for partnering with MANA!`;
    } else {
      message =
        `*MANA TOURS & TRAVELS — TRIP BILL & RECEIPT*\n` +
        `Bill No: ${bill.docNo} | Date: ${bill.date}\n` +
        `Customer: ${bill.customerName || 'Valued Guest'}\n` +
        `Vehicle: ${bill.vehicleModel}\n` +
        `Route/Service: ${bill.route}\n` +
        `----------------------------------------\n` +
        `Rental (${bill.days}d × ${formatInr(toNum(bill.dailyRate))}): ${formatInr(baseRent)}\n` +
        (extraKmCharge > 0 ? `Extra KM (${extraKm} km): ${formatInr(extraKmCharge)}\n` : '') +
        (tolls > 0 ? `FASTag / Tolls: ${formatInr(tolls)}\n` : '') +
        (battaPermit > 0 ? `Driver Batta / Permit: ${formatInr(battaPermit)}\n` : '') +
        (discount > 0 ? `Welcome / Promo Discount: -${formatInr(discount)}\n` : '') +
        `Total Trip Amount: ${formatInr(grossTotal)}\n` +
        `Advance Paid: ${formatInr(advancePaid)}\n` +
        `*Balance Payable: ${formatInr(Math.max(0, balanceDue))}*\n\n` +
        (balanceDue > 0 ? `💳 Pay via UPI: 9908300718@upi\n${upiPayLink}\n\n` : '✅ Fully Settled!\n\n') +
        `⭐ Enjoyed the ride? Share a quick review: https://www.reviewsmart.online/r/mana-tours-travels`;
    }

    window.open(
      `https://wa.me/${target}?text=${encodeURIComponent(message)}`,
      '_blank'
    );
  };

  return (
    <div className={styles.pageWrapper}>
      {/* ══ 1. DESK TOOLBAR (HIDDEN ON PRINT) ══ */}
      <div className={`${styles.topBar} ${styles.noPrint}`}>
        <div className={styles.topBarRow}>
          <div>
            <div className={styles.topTitle}>
              🧾 MANA Operations Desk — Invoice, Duty Slip &amp; Partner Payouts
            </div>
            <div className={styles.topSubtitle}>
              Generate A4 print-ready bills, chauffeur duty slips, or weekly 70/30 owner payout statements in seconds.
            </div>
          </div>

          <div className={styles.topActions}>
            <button
              type="button"
              onClick={() => setShowEditor(!showEditor)}
              className={styles.btnSecondary}
            >
              {showEditor ? 'Hide Editor' : '✏️ Edit Fields'}
            </button>
            <button type="button" onClick={handleWhatsAppShare} className={styles.btnSecondary}>
              💬 Send on WhatsApp
            </button>
            <button type="button" onClick={handlePrint} className={styles.btnPrint}>
              🖨️ Print A4 / Save PDF
            </button>
            <Link href="/admin" className={styles.btnSecondary}>
              ⚙️ Admin
            </Link>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className={styles.modeTabs}>
          <button
            type="button"
            onClick={() => setMode('invoice')}
            className={`${styles.modeBtn} ${mode === 'invoice' ? styles.modeBtnActive : ''}`}
          >
            🧾 Customer Trip Invoice / Bill
          </button>
          <button
            type="button"
            onClick={() => setMode('dutyslip')}
            className={`${styles.modeBtn} ${mode === 'dutyslip' ? styles.modeBtnActive : ''}`}
          >
            🚗 Chauffeur Trip Duty Slip
          </button>
          <button
            type="button"
            onClick={() => setMode('partner')}
            className={`${styles.modeBtn} ${mode === 'partner' ? styles.modeBtnActive : ''}`}
          >
            🤝 Partner Weekly Settlement (70/30)
          </button>
        </div>

        {/* Quick Live Input Controls */}
        {showEditor && (
          <div className={styles.editorGrid}>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Bill / Slip Ref No.</label>
              <input
                className={styles.fieldInput}
                value={bill.docNo}
                onChange={(e) => updateField('docNo', e.target.value)}
              />
            </div>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Date</label>
              <input
                className={styles.fieldInput}
                value={bill.date}
                onChange={(e) => updateField('date', e.target.value)}
              />
            </div>

            {mode !== 'partner' ? (
              <>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Customer Name</label>
                  <input
                    className={styles.fieldInput}
                    placeholder="e.g. Kedeswar Reddy"
                    value={bill.customerName}
                    onChange={(e) => updateField('customerName', e.target.value)}
                  />
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Customer Mobile</label>
                  <input
                    className={styles.fieldInput}
                    placeholder="+91 98480..."
                    value={bill.customerPhone}
                    onChange={(e) => updateField('customerPhone', e.target.value)}
                  />
                </div>
              </>
            ) : (
              <>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Partner / Owner Name</label>
                  <input
                    className={styles.fieldInput}
                    value={bill.partnerOwner}
                    onChange={(e) => updateField('partnerOwner', e.target.value)}
                  />
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Owner Share (%)</label>
                  <input
                    className={styles.fieldInput}
                    type="number"
                    value={bill.partnerSharePercent}
                    onChange={(e) => updateField('partnerSharePercent', e.target.value)}
                  />
                </div>
              </>
            )}

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Vehicle Model</label>
              <input
                className={styles.fieldInput}
                value={bill.vehicleModel}
                onChange={(e) => updateField('vehicleModel', e.target.value)}
              />
            </div>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Reg Number</label>
              <input
                className={styles.fieldInput}
                placeholder="AP 04 ..."
                value={bill.regNumber}
                onChange={(e) => updateField('regNumber', e.target.value)}
              />
            </div>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Route / Particulars</label>
              <input
                className={styles.fieldInput}
                value={mode === 'partner' ? bill.partnerTripsSummary : bill.route}
                onChange={(e) =>
                  updateField(mode === 'partner' ? 'partnerTripsSummary' : 'route', e.target.value)
                }
              />
            </div>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Days / Qty</label>
              <input
                className={styles.fieldInput}
                type="number"
                value={bill.days}
                onChange={(e) => updateField('days', e.target.value)}
              />
            </div>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Rate / Day (₹)</label>
              <input
                className={styles.fieldInput}
                type="number"
                value={bill.dailyRate}
                onChange={(e) => updateField('dailyRate', e.target.value)}
              />
            </div>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Start Odo (km)</label>
              <input
                className={styles.fieldInput}
                type="number"
                value={bill.startKm}
                onChange={(e) => updateField('startKm', e.target.value)}
              />
            </div>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Closing Odo (km)</label>
              <input
                className={styles.fieldInput}
                type="number"
                value={bill.endKm}
                onChange={(e) => updateField('endKm', e.target.value)}
              />
            </div>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Included KM Limit</label>
              <input
                className={styles.fieldInput}
                type="number"
                value={bill.includedKm}
                onChange={(e) => updateField('includedKm', e.target.value)}
              />
            </div>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Extra KM Rate (₹)</label>
              <input
                className={styles.fieldInput}
                type="number"
                value={bill.extraKmRate}
                onChange={(e) => updateField('extraKmRate', e.target.value)}
              />
            </div>

            {mode !== 'partner' ? (
              <>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>FASTag / Tolls (₹)</label>
                  <input
                    className={styles.fieldInput}
                    type="number"
                    value={bill.tollsFastag}
                    onChange={(e) => updateField('tollsFastag', e.target.value)}
                  />
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Batta / Permit (₹)</label>
                  <input
                    className={styles.fieldInput}
                    type="number"
                    value={bill.driverBattaPermit}
                    onChange={(e) => updateField('driverBattaPermit', e.target.value)}
                  />
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Promo Discount (₹)</label>
                  <input
                    className={styles.fieldInput}
                    type="number"
                    value={bill.discount}
                    onChange={(e) => updateField('discount', e.target.value)}
                  />
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Advance Paid (₹)</label>
                  <input
                    className={styles.fieldInput}
                    type="number"
                    value={bill.advancePaid}
                    onChange={(e) => updateField('advancePaid', e.target.value)}
                  />
                </div>
              </>
            ) : (
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Washing / Maint. Deduction (₹)</label>
                <input
                  className={styles.fieldInput}
                  type="number"
                  value={bill.partnerDeductions}
                  onChange={(e) => updateField('partnerDeductions', e.target.value)}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* ══ 2. PRINTABLE A4 DOCUMENT SHEET ══ */}
      <main className={styles.paperSheet}>
        {/* Header */}
        <header className={styles.docHeader}>
          <div>
            <h1 className={styles.companyName}>{BUSINESS.name}</h1>
            <p className={styles.companyTagline}>{BUSINESS.tagline}</p>
            <div className={styles.companyMeta}>
              <strong>Address:</strong> {BUSINESS.address}
              <br />
              <strong>Dispatch &amp; Billing:</strong> {BUSINESS.phone.pavanDisplay} ·{' '}
              <strong>24/7 Helpline:</strong> {BUSINESS.phone.helpdeskDisplay}
              <br />
              <strong>Website:</strong> www.manatoursandtravels.com · <strong>UPI ID:</strong> 9908300718@upi
            </div>
          </div>

          <div className={styles.docIdColumn}>
            <span className={styles.docBadge}>
              {mode === 'invoice'
                ? 'TRIP INVOICE / RECEIPT'
                : mode === 'dutyslip'
                ? 'CHAUFFEUR DUTY SLIP'
                : 'PARTNER PAYOUT STATEMENT'}
            </span>
            <div className={styles.docRef}>REF: {bill.docNo}</div>
            <div style={{ fontSize: '0.8rem', color: '#475569' }}>Date: {bill.date}</div>
          </div>
        </header>

        <div className={styles.titleBanner}>
          <div className={styles.titleBannerMain}>
            {mode === 'invoice' && 'OFFICIAL TAXABLE TRIP BILL & SECURITY SETTLEMENT'}
            {mode === 'dutyslip' && 'CHAUFFEUR DISPATCH & GARAGE-TO-GARAGE DUTY SLIP'}
            {mode === 'partner' && 'COMMERCIAL FLEET PARTNER — WEEKLY SETTLEMENT STATEMENT'}
          </div>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748b' }}>
            Kadapa, YSR District, A.P.
          </div>
        </div>

        {/* Parties / Vehicle Grid */}
        <div className={styles.infoGrid}>
          <div className={styles.infoCard}>
            <div className={styles.infoCardTitle}>
              {mode === 'partner' ? 'Vehicle Owner / Fleet Partner' : 'Customer / Billed To'}
            </div>
            {mode === 'partner' ? (
              <div className={styles.infoRow}>
                <strong>Owner Name:</strong> {bill.partnerOwner}
                <br />
                <strong>Agreement Ref:</strong> {bill.partnerAgreementRef}
                <br />
                <strong>Summary:</strong> {bill.partnerTripsSummary}
                <br />
                <strong>Revenue Split:</strong> {partnerSharePct}% Owner / {100 - partnerSharePct}% MANA
              </div>
            ) : (
              <div className={styles.infoRow}>
                <strong>Name:</strong> {bill.customerName || '______________________________'}
                <br />
                <strong>Mobile:</strong> {bill.customerPhone || '+91 ____________________'}
                <br />
                <strong>Pickup Point:</strong> {bill.pickupAddress}
                <br />
                <strong>Route / Service:</strong> {bill.route} ({bill.serviceType})
              </div>
            )}
          </div>

          <div className={styles.infoCard}>
            <div className={styles.infoCardTitle}>Vehicle &amp; Telemetry Summary</div>
            <div className={styles.infoRow}>
              <strong>Vehicle:</strong> {bill.vehicleModel}
              <br />
              <strong>Reg. Number:</strong> {bill.regNumber || '______________________'}
              <br />
              <strong>Odometer:</strong>{' '}
              {startKmNum > 0 || endKmNum > 0
                ? `${startKmNum.toLocaleString('en-IN')} km → ${endKmNum.toLocaleString('en-IN')} km (${totalKmRun.toLocaleString('en-IN')} km run)`
                : 'Start: ________ km  |  Close: ________ km'}
              <br />
              {mode === 'dutyslip' ? (
                <>
                  <strong>Chauffeur:</strong> {bill.driverName} ({bill.driverPhone})
                </>
              ) : (
                <>
                  <strong>Deposit Status:</strong> {bill.depositStatus}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Duty Slip Time/KM Verification Box */}
        {mode === 'dutyslip' && (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Checkpoint</th>
                <th>Date</th>
                <th>Time (AM/PM)</th>
                <th>Odometer Reading (KM)</th>
                <th>Customer Initials</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Garage Out / Pickup</strong></td>
                <td>{bill.date}</td>
                <td>______ : ______</td>
                <td>{startKmNum > 0 ? `${startKmNum.toLocaleString('en-IN')} km` : '________________ km'}</td>
                <td></td>
              </tr>
              <tr>
                <td><strong>Trip Drop / Garage In</strong></td>
                <td>____ / ____ / ______</td>
                <td>______ : ______</td>
                <td>{endKmNum > 0 ? `${endKmNum.toLocaleString('en-IN')} km` : '________________ km'}</td>
                <td></td>
              </tr>
            </tbody>
          </table>
        )}

        {/* Billing Line Items */}
        {mode !== 'partner' ? (
          <>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th style={{ width: '8%' }}>#</th>
                  <th style={{ width: '50%' }}>Service / Charge Description</th>
                  <th style={{ width: '14%' }} className={styles.numCol}>Qty / Units</th>
                  <th style={{ width: '14%' }} className={styles.numCol}>Rate</th>
                  <th style={{ width: '14%' }} className={styles.numCol}>Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>
                    <strong>{bill.serviceType} — {bill.vehicleModel}</strong>
                    <div style={{ fontSize: '0.75rem', color: '#475569' }}>
                      Includes {bill.includedKm} km allowance · {bill.route}
                    </div>
                  </td>
                  <td className={styles.numCol}>{bill.days} Day(s)</td>
                  <td className={styles.numCol}>{formatInr(toNum(bill.dailyRate))}</td>
                  <td className={styles.numCol}><strong>{formatInr(baseRent)}</strong></td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>
                    Extra Kilometre Charges (Beyond {bill.includedKm} km included)
                  </td>
                  <td className={styles.numCol}>{extraKm} km</td>
                  <td className={styles.numCol}>{formatInr(toNum(bill.extraKmRate))}/km</td>
                  <td className={styles.numCol}>{formatInr(extraKmCharge)}</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>FASTag Highway Tolls &amp; State Border Taxes (Actuals)</td>
                  <td className={styles.numCol}>Actuals</td>
                  <td className={styles.numCol}>—</td>
                  <td className={styles.numCol}>{formatInr(tolls)}</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>Driver Batta / Parking / Night Allowance</td>
                  <td className={styles.numCol}>Trip</td>
                  <td className={styles.numCol}>—</td>
                  <td className={styles.numCol}>{formatInr(battaPermit)}</td>
                </tr>
                {discount > 0 && (
                  <tr>
                    <td>5</td>
                    <td style={{ color: '#059669' }}><strong>Welcome / Loyalty Promo Discount</strong></td>
                    <td className={styles.numCol}>1</td>
                    <td className={styles.numCol}>—</td>
                    <td className={styles.numCol} style={{ color: '#059669' }}>
                      <strong>- {formatInr(discount)}</strong>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            <div className={styles.summaryWrap}>
              <div className={styles.paymentBox}>
                <strong>Payment &amp; Security Settlement Notes:</strong>
                <ul style={{ margin: '6px 0 0', paddingLeft: '16px' }}>
                  <li><strong>UPI Payee:</strong> MANA Tours and Travels (<code>9908300718@upi</code>)</li>
                  <li>Full self-drive rental is settled in advance at vehicle handover.</li>
                  <li>Refundable Security Deposit (₹15,000 or 2-Wheeler collateral) is released immediately after return inspection.</li>
                  <li>All disputes subject to Kadapa, YSR District jurisdiction.</li>
                </ul>
              </div>

              <table className={styles.totalsTable}>
                <tbody>
                  <tr>
                    <td><strong>Gross Trip Total</strong></td>
                    <td className={styles.numCol}><strong>{formatInr(grossTotal)}</strong></td>
                  </tr>
                  <tr>
                    <td>Advance / Token Paid</td>
                    <td className={styles.numCol}>- {formatInr(advancePaid)}</td>
                  </tr>
                  <tr className={styles.grandTotalRow}>
                    <td>{balanceDue >= 0 ? 'NET BALANCE PAYABLE' : 'REFUND TO CUSTOMER'}</td>
                    <td className={styles.numCol}>{formatInr(Math.abs(balanceDue))}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        ) : (
          /* Partner Settlement Table */
          <>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th style={{ width: '8%' }}>#</th>
                  <th style={{ width: '58%' }}>Fleet Earnings &amp; Revenue Split Breakdown</th>
                  <th style={{ width: '17%' }} className={styles.numCol}>Basis</th>
                  <th style={{ width: '17%' }} className={styles.numCol}>Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>
                    <strong>Gross Customer Rental Pool Collected</strong>
                    <div style={{ fontSize: '0.75rem', color: '#475569' }}>
                      {bill.days} Active Days × {formatInr(toNum(bill.dailyRate))}/day
                      {extraKmCharge > 0 ? ` + Extra KM (${formatInr(extraKmCharge)})` : ''}
                    </div>
                  </td>
                  <td className={styles.numCol}>100% Gross</td>
                  <td className={styles.numCol}><strong>{formatInr(partnerGrossRental)}</strong></td>
                </tr>
                <tr>
                  <td>2</td>
                  <td><strong>Partner / Vehicle Owner Revenue Share</strong></td>
                  <td className={styles.numCol}>{partnerSharePct}% Owner</td>
                  <td className={styles.numCol}><strong>{formatInr(ownerGrossShare)}</strong></td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>MANA Management, Marketing, KYC &amp; Dispatch Fee</td>
                  <td className={styles.numCol}>{100 - partnerSharePct}% Operator</td>
                  <td className={styles.numCol}>{formatInr(operatorMgmtFee)}</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>Approved Servicing / Washing Adjustments (if any)</td>
                  <td className={styles.numCol}>Actuals</td>
                  <td className={styles.numCol}>- {formatInr(toNum(bill.partnerDeductions))}</td>
                </tr>
              </tbody>
            </table>

            <div className={styles.summaryWrap}>
              <div className={styles.paymentBox}>
                <strong>Settlement Verification:</strong>
                <ul style={{ margin: '6px 0 0', paddingLeft: '16px' }}>
                  <li>Tolls, FASTag, and customer fuel are pass-throughs and do not reduce Owner Share.</li>
                  <li>Disbursed every Monday via UPI / Bank NEFT under Agreement <strong>{bill.partnerAgreementRef}</strong>.</li>
                  <li>Owner may verify live trip kms anytime via 24/7 GPS Telematics App.</li>
                </ul>
              </div>

              <table className={styles.totalsTable}>
                <tbody>
                  <tr>
                    <td>Gross Owner Share ({partnerSharePct}%)</td>
                    <td className={styles.numCol}>{formatInr(ownerGrossShare)}</td>
                  </tr>
                  <tr>
                    <td>Approved Adjustments</td>
                    <td className={styles.numCol}>- {formatInr(toNum(bill.partnerDeductions))}</td>
                  </tr>
                  <tr className={styles.grandTotalRow}>
                    <td>NET WEEKLY PAYOUT</td>
                    <td className={styles.numCol}>{formatInr(netPartnerPayout)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Signatures */}
        <div className={styles.sigRow}>
          <div className={styles.sigBox}>
            <div className={styles.sigSpace} />
            <div>______________________________________</div>
            <strong>
              {mode === 'partner' ? bill.partnerOwner : bill.customerName || 'Customer / Authorized Renter'}
            </strong>
            <div>{mode === 'partner' ? 'Vehicle Owner Acknowledgement' : 'Customer Signature'}</div>
          </div>

          <div className={styles.sigBox}>
            <div className={styles.sigSpace} />
            <div>______________________________________</div>
            <strong>For MANA TOURS AND TRAVELS</strong>
            <div>Authorized Signatory · Kadapa Dispatch Desk</div>
          </div>
        </div>

        <div className={styles.footerNote}>
          Thank you for travelling with MANA Tours &amp; Travels Kadapa · Rate us 5★ on Google: www.reviewsmart.online/r/mana-tours-travels
        </div>
      </main>
    </div>
  );
}

export default function InvoicePage() {
  return (
    <Suspense fallback={<div style={{ padding: '60px', textAlign: 'center', color: '#fff' }}>Loading Billing Desk...</div>}>
      <InvoiceContent />
    </Suspense>
  );
}
