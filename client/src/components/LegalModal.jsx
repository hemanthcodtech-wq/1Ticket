import React, { useState } from 'react';
import {
  FileText,
  ShieldCheck,
  RotateCcw,
  AlertTriangle,
  Award,
  Cookie,
  CalendarX,
  Sparkles,
  ChevronRight,
  Ticket
} from 'lucide-react';

export default function LegalModal({ activeTab = 'terms', onClose }) {
  const [currentPolicy, setCurrentPolicy] = useState(activeTab === 'coupon-policy' ? 'pass-policy' : activeTab);

  const policies = [
    { id: 'terms', name: 'Terms & Conditions', icon: <FileText size={16} /> },
    { id: 'privacy', name: 'Privacy Policy', icon: <ShieldCheck size={16} /> },
    { id: 'refund', name: 'Refund & Cancellation', icon: <RotateCcw size={16} /> },
    { id: 'disclaimer', name: 'Disclaimer', icon: <AlertTriangle size={16} /> },
    { id: 'pass-policy', name: 'Summit Pass Policy', icon: <Award size={16} /> },
    { id: 'cookie', name: 'Cookie Policy', icon: <Cookie size={16} /> },
    { id: 'event-cancel', name: 'Summit Postponement & Cancellation', icon: <CalendarX size={16} /> }
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '1000px',
          width: '95%',
          height: '85vh',
          display: 'flex',
          flexDirection: 'column',
          padding: 0,
          overflow: 'hidden'
        }}
      >
        {/* Header */}
        <div style={{
          padding: '16px 24px',
          background: 'rgba(212, 175, 55, 0.05)',
          borderBottom: '1px solid rgba(212, 175, 55, 0.25)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #f6c042, #ca8a04)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#000'
            }}>
              <ShieldCheck size={18} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.15rem', color: '#ffffff' }}>
                1meet Legal, Policies & Trust Center
              </h3>
              <p style={{ margin: 0, fontSize: '0.74rem', color: '#9ca3af' }}>
                Official summit guidelines, 0% brokerage policy, investor admissions, and privacy protocols
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="btn-gold-outline"
            style={{ padding: '5px 14px', fontSize: '0.8rem' }}
          >
            Close
          </button>
        </div>

        {/* Modal Layout: Sidebar & Content */}
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          {/* Sidebar Tabs */}
          <div style={{
            width: '260px',
            borderRight: '1px solid rgba(255, 255, 255, 0.08)',
            background: '#090b10',
            overflowY: 'auto',
            padding: '12px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {policies.map((p) => {
                const isActive = currentPolicy === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setCurrentPolicy(p.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      fontSize: '0.84rem',
                      fontWeight: isActive ? 700 : 500,
                      background: isActive ? 'rgba(246, 192, 66, 0.14)' : 'transparent',
                      color: isActive ? '#f6c042' : '#9ca3af',
                      border: isActive ? '1px solid rgba(246, 192, 66, 0.35)' : '1px solid transparent',
                      textAlign: 'left',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {p.icon}
                    <span style={{ flex: 1 }}>{p.name}</span>
                    {isActive && <ChevronRight size={14} />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content Pane */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '28px 36px',
            background: '#0d1017',
            fontSize: '0.9rem',
            lineHeight: 1.68,
            color: '#d1d5db'
          }}>
            {/* 1. Terms and Conditions */}
            {currentPolicy === 'terms' && (
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', color: '#f6c042', fontSize: '1.8rem', marginBottom: '8px' }}>
                  Terms and Conditions
                </h2>
                <p style={{ color: '#9ca3af', fontSize: '0.8rem', marginBottom: '20px' }}>
                  <strong>Last Updated:</strong> 2026 | 1meet Change Life Summit
                </p>
                <p>
                  Welcome to <strong>1meet</strong> (https://www.1meet.in). These Terms and Conditions govern your access to the 1meet summit platform, summit pass purchases, investor registration, business pitching, and attendance at the 1meet Change Life Summit.
                </p>

                <h3 style={{ color: '#fff', fontSize: '1.2rem', marginTop: '24px', marginBottom: '8px' }}>1. Summit Overview & Purpose</h3>
                <p>
                  1meet is an exclusive business and investment summit platform engineered to connect angel investors, venture capitalists, and high-net-worth individuals (ticket sizes ₹5,000 to ₹500 Cr+) directly with verified business founders and entrepreneurs. 
                </p>
                <p>
                  <strong>0% Commission Guarantee:</strong> 1meet charges zero brokerage, zero equity cuts, and 0% commission on any funding, partnership, or financial transaction negotiated between attendees.
                </p>

                <h3 style={{ color: '#fff', fontSize: '1.2rem', marginTop: '24px', marginBottom: '8px' }}>2. 4-Role Summit Framework</h3>
                <ul style={{ paddingLeft: '20px', marginBottom: '16px' }}>
                  <li><strong>Investor (Free VIP Pass ₹0):</strong> Verified angel investors, HNIs, and institutional representatives receiving complimentary VIP summit entry, 1-on-1 deal pod access, and founder pitch deck access.</li>
                  <li><strong>Business Man / Founder (Paid Pass):</strong> Entrepreneurs, startup founders, and enterprise leaders purchasing official passes for live stage pitching, exhibition space, and direct access to registered investors.</li>
                  <li><strong>Coordinator:</strong> Authorized event desk staff responsible for validating QR passes at summit entrance checkpoints.</li>
                  <li><strong>Administrator:</strong> Central platform management overseeing verified registrations, venue compliance, and summit operations.</li>
                </ul>

                <h3 style={{ color: '#fff', fontSize: '1.2rem', marginTop: '24px', marginBottom: '8px' }}>3. Summit Passes and Admission</h3>
                <p>
                  Every attendee must present a valid, digitally authenticated 1meet QR Pass issued via https://www.1meet.in. Passes are uniquely generated and validated at summit entry gates by official 1meet coordinators. Duplicated, altered, or unauthorized passes will be denied admission without liability.
                </p>

                <h3 style={{ color: '#fff', fontSize: '1.2rem', marginTop: '24px', marginBottom: '8px' }}>4. Code of Conduct & Pitch Ethics</h3>
                <p>
                  All participants must maintain the highest standards of professional integrity. Pitch presentations must accurately represent the business financials and status. False or misleading presentations will result in immediate disqualification and removal from the summit venue.
                </p>

                <h3 style={{ color: '#fff', fontSize: '1.2rem', marginTop: '24px', marginBottom: '8px' }}>5. Governing Law</h3>
                <p>
                  These terms are governed by and construed in accordance with the laws of India. Any disputes arising in connection with the summit will be subject to the exclusive jurisdiction of the competent courts in India.
                </p>
              </div>
            )}

            {/* 2. Privacy Policy */}
            {currentPolicy === 'privacy' && (
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', color: '#f6c042', fontSize: '1.8rem', marginBottom: '8px' }}>
                  Privacy Policy
                </h2>
                <p style={{ color: '#9ca3af', fontSize: '0.8rem', marginBottom: '20px' }}>
                  <strong>Last Updated:</strong> 2026 | 1meet Change Life
                </p>
                <p>
                  1meet respects the privacy of all summit attendees, investors, and business founders. This Privacy Policy outlines our transparent data practices.
                </p>

                <h3 style={{ color: '#fff', fontSize: '1.2rem', marginTop: '24px', marginBottom: '8px' }}>1. Information We Collect</h3>
                <p><strong>Registration details:</strong> Full Name, Email Address (e.g. 1meetchangelife@gmail.com), Mobile Helpline number (+91 93964 30548), Organization/Company name, and designation.</p>
                <p><strong>Pass details:</strong> Pass Type (Investor VIP ₹0 / Business Man Pass), Unique Pass Serial Code, Event Date, QR Verification Status, and Check-in timestamp.</p>
                <p><strong>Payment details:</strong> Transaction IDs and payment confirmation status processed securely via standard RBI-authorized payment gateways (Razorpay). 1meet does not store credit/debit card numbers or net banking passwords.</p>

                <h3 style={{ color: '#fff', fontSize: '1.2rem', marginTop: '24px', marginBottom: '8px' }}>2. How Your Information is Used</h3>
                <ul style={{ paddingLeft: '20px', marginBottom: '16px' }}>
                  <li>To generate and email your digital 1meet Summit Pass with QR code.</li>
                  <li>To authenticate entry at summit registration desks via coordinator scanners.</li>
                  <li>To provide direct customer care and summit updates via 1meetchangelife@gmail.com or helpline +91 93964 30548.</li>
                  <li>To maintain venue safety and regulatory compliance.</li>
                </ul>

                <h3 style={{ color: '#fff', fontSize: '1.2rem', marginTop: '24px', marginBottom: '8px' }}>3. Data Protection</h3>
                <p>
                  We implement robust enterprise security protocols, encryption, and access controls to ensure your contact and registration data is securely protected against unauthorized disclosure.
                </p>
              </div>
            )}

            {/* 3. Refund and Cancellation Policy */}
            {currentPolicy === 'refund' && (
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', color: '#f6c042', fontSize: '1.8rem', marginBottom: '8px' }}>
                  Refund and Cancellation Policy
                </h2>
                <p style={{ color: '#9ca3af', fontSize: '0.8rem', marginBottom: '20px' }}>
                  <strong>Last Updated:</strong> 2026 | 1meet Summit
                </p>
                <p>
                  This policy outlines guidelines for summit pass registrations, cancellations, and payment resolutions for the 1meet Change Life Summit.
                </p>

                <h3 style={{ color: '#fff', fontSize: '1.2rem', marginTop: '24px', marginBottom: '8px' }}>1. Paid Business Passes</h3>
                <p>
                  Passes purchased for the 1meet Summit grant reserved seating, pitch allocation, and exhibition networking benefits. Because venue capacity and pitch slots are strictly limited:
                </p>
                <ul style={{ paddingLeft: '20px', marginBottom: '16px' }}>
                  <li>Cancellations requested at least 7 days prior to the summit date are eligible for a 80% refund (20% administrative & processing deduction).</li>
                  <li>Cancellations within 7 days of the summit date are non-refundable, but passes may be transferred to a nominated company executive upon prior written request.</li>
                </ul>

                <h3 style={{ color: '#fff', fontSize: '1.2rem', marginTop: '24px', marginBottom: '8px' }}>2. Free Investor Passes</h3>
                <p>
                  Investor VIP passes are issued complimentary (₹0) to accredited investors. If an investor is unable to attend, we kindly request cancellation at least 48 hours in advance so the reserved deal pod may be reallocated.
                </p>

                <h3 style={{ color: '#fff', fontSize: '1.2rem', marginTop: '24px', marginBottom: '8px' }}>3. Duplicate or Failed Transactions</h3>
                <p>
                  In the event of accidental duplicate payments or deductions for unconfirmed passes, our team will initiate a full refund within 3 business days. Funds typically credit to your bank account within 5-7 business days. Contact <strong>1meetchangelife@gmail.com</strong> or call <strong>+91 93964 30548</strong>.
                </p>
              </div>
            )}

            {/* 4. Disclaimer */}
            {currentPolicy === 'disclaimer' && (
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', color: '#f6c042', fontSize: '1.8rem', marginBottom: '8px' }}>
                  Summit Disclaimer
                </h2>
                <p style={{ color: '#9ca3af', fontSize: '0.8rem', marginBottom: '20px' }}>
                  <strong>Last Updated:</strong> 2026 | 1meet Change Life
                </p>
                <p>
                  The 1meet Summit serves as a premier executive networking and dealmaking conduit connecting capital investors with business founders.
                </p>

                <h3 style={{ color: '#fff', fontSize: '1.2rem', marginTop: '24px', marginBottom: '8px' }}>1. No Financial Advice or Guarantee</h3>
                <p>
                  1meet is an event platform and summit organizer. 1meet is not a registered investment advisor, broker-dealer, or financial intermediary under SEBI or any regulatory agency. Pitch presentations and deal discussions represent independent information provided solely by the presenting founders.
                </p>
                <p>
                  Investors are solely responsible for conducting their own independent due diligence, audits, and legal reviews before committing capital. 1meet does not guarantee investment returns or venture success.
                </p>

                <h3 style={{ color: '#fff', fontSize: '1.2rem', marginTop: '24px', marginBottom: '8px' }}>2. 0% Brokerage & Direct Deals</h3>
                <p>
                  1meet does not take commissions, advisory fees, or success cuts on agreements concluded between attendees. All term sheets and investments are settled directly between the participating parties.
                </p>
              </div>
            )}

            {/* 5. Summit Pass Policy */}
            {currentPolicy === 'pass-policy' && (
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', color: '#f6c042', fontSize: '1.8rem', marginBottom: '8px' }}>
                  Summit Pass Issuance & Entry Policy
                </h2>
                <h3 style={{ color: '#fff', fontSize: '1.2rem', marginTop: '20px', marginBottom: '8px' }}>1. Digital Pass Issuance</h3>
                <p>
                  Every confirmed pass is generated instantly in high-definition digital format with a tamper-resistant QR code and unique serial identifier. Passes are delivered via email and accessible anytime under the "My Passes" portal on https://www.1meet.in.
                </p>
                <h3 style={{ color: '#fff', fontSize: '1.2rem', marginTop: '20px', marginBottom: '8px' }}>2. Check-In & Verification</h3>
                <p>
                  Attendees must present their digital or printed QR pass at the 1meet registration counter. Authorized 1meet coordinators will scan the pass for instantaneous badge issuance and venue entry.
                </p>
                <h3 style={{ color: '#fff', fontSize: '1.2rem', marginTop: '20px', marginBottom: '8px' }}>3. Role-Based Badges</h3>
                <p>
                  Passes are designated specifically as <strong>Investor VIP Pass</strong> or <strong>Business Man Summit Pass</strong>. Badges and venue access privileges correspond strictly to the registered pass type.
                </p>
              </div>
            )}

            {/* 6. Cookie Policy */}
            {currentPolicy === 'cookie' && (
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', color: '#f6c042', fontSize: '1.8rem', marginBottom: '8px' }}>
                  Cookie Policy
                </h2>
                <p>
                  1meet uses cookies and local session storage strictly to facilitate secure login sessions, pass retrieval, and smooth navigation across summit pages.
                </p>
                <h3 style={{ color: '#fff', fontSize: '1.2rem', marginTop: '20px', marginBottom: '8px' }}>Types of Storage Used:</h3>
                <p><strong>Authentication Storage:</strong> Keeps coordinators and administrators securely signed into their portal.</p>
                <p><strong>Pass Retrieval Storage:</strong> Remembers your registered email on your device so you can view your summit passes under "My Passes".</p>
                <p><strong>Performance:</strong> Optimizes fast loading of summit graphics and agendas.</p>
              </div>
            )}

            {/* 7. Summit Postponement & Cancellation */}
            {currentPolicy === 'event-cancel' && (
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', color: '#f6c042', fontSize: '1.8rem', marginBottom: '8px' }}>
                  Summit Postponement and Cancellation Policy
                </h2>
                <p>
                  1meet is committed to executing world-class summits. In the rare event of severe weather, regulatory directives, or force majeure conditions requiring summit date or venue rescheduling:
                </p>
                <ul style={{ paddingLeft: '20px', marginBottom: '16px' }}>
                  <li>All registered pass holders will be notified promptly via registered email and SMS helpline updates.</li>
                  <li>Confirmed passes will automatically transfer and remain valid for the rescheduled summit date.</li>
                  <li>If an attendee cannot attend the rescheduled summit date, a full pass transfer or credit pass for the subsequent summit edition will be provided.</li>
                </ul>
                <p style={{ marginTop: '20px', color: '#9ca3af' }}>
                  For any summit assistance, contact the 1meet executive team at <strong>1meetchangelife@gmail.com</strong> or <strong>+91 93964 30548</strong>.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
