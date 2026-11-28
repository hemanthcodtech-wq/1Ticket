import React from 'react';
import { motion } from 'framer-motion';
import TypewriterHeader from './TypewriterHeader';
import {
  Compass,
  CheckCircle,
  LogIn,
  CreditCard,
  QrCode,
  Gift,
  Headphones,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Lock,
  FileCheck,
  Check,
  Ticket,
  ChevronRight,
  TrendingUp,
  Briefcase,
  Users
} from 'lucide-react';

export default function HowItWorksPage({ onExploreCoupons }) {
  const steps = [
    {
      number: '01',
      title: 'Step 1: Choose Your Summit Role',
      icon: <Compass size={24} color="#f6c042" />,
      tag: 'Role Selection',
      desc: '1meet brings together four essential pillars of the deal ecosystem:',
      items: [
        'Investor: Complimentary VIP entrance for angels, VCs, family offices, and HNIs.',
        'Business Man: Paid live pitching pass for startups, manufacturers, and local vendors.',
        'Coordinator: Summit facilitation partners who guide deal flow and meeting lounges.',
        'Admin: Security clearance, KYC validation, QR scanning, and platform governance.'
      ],
      footerNote: 'All connections on 1meet are direct with 0% brokerage or platform commission.'
    },
    {
      number: '02',
      title: 'Step 2: Claim or Purchase Your Pass',
      icon: <Ticket size={24} color="#f6c042" />,
      tag: 'Pass Issuance',
      desc: 'Frictionless access designed around role privileges:',
      body: 'Investors claim instant Free passes (₹0) to evaluate curated ventures. Business owners purchase the official Business Pass (₹499) for guaranteed live pitching, directory listing, and exhibition desk access.',
      footerNote: 'Every issued pass includes an encrypted cryptographic QR code for instant entry.'
    },
    {
      number: '03',
      title: 'Step 3: Direct 1-on-1 Pitching & Dealmaking',
      icon: <TrendingUp size={24} color="#f6c042" />,
      tag: 'Deal Flow',
      desc: 'Where capital meets visionary execution across all scales:',
      body: 'From local vegetable vendors and regional retailers to high-growth tech startups and heavy manufacturers — present your business numbers directly to active investors allocating from ₹5,000 to ₹500 Cr+.'
    },
    {
      number: '04',
      title: 'Step 4: Summit Day Fast-Track Check-In',
      icon: <QrCode size={24} color="#f6c042" />,
      tag: 'On-Ground Access',
      desc: 'Seamless arrival and verification at the venue:',
      body: 'Display your pass QR code at the registration desk. Dedicated summit Coordinators scan and verify your credential, issuing official floor badges for the VIP investor lounge or main stage.'
    },
    {
      number: '05',
      title: 'Step 5: Coordinated Private Lounges',
      icon: <Briefcase size={24} color="#f6c042" />,
      tag: 'Executive Pods',
      desc: 'Distraction-free environment for contract negotiations:',
      body: 'Take advantage of private 1meet deal pods equipped with high-speed presentation screens, NDA templates, and direct founder-investor discussion tables.'
    },
    {
      number: '06',
      title: 'Step 6: Close Deals with 0% Commission',
      icon: <ShieldCheck size={24} color="#f6c042" />,
      tag: '100% Direct',
      desc: 'Keep every single rupee of capital raised:',
      body: 'Unlike broker networks that take 3% to 8% fees, 1meet takes 0% cut. 100% of the investment agreed upon goes straight into your business growth.'
    }
  ];

  return (
    <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '30px 24px 60px' }}>
      {/* Hero Header Section */}
      <section style={{
        position: 'relative',
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1px solid rgba(212, 175, 55, 0.25)',
        marginBottom: '48px',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8)'
      }}>
        {/* Background Image */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
          <img
            src="/hero-summit.jpg"
            alt="How 1meet Works"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 35%' }}
          />
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, rgba(6, 7, 9, 0.96) 0%, rgba(6, 7, 9, 0.88) 50%, rgba(6, 7, 9, 0.6) 100%)'
          }} />
        </div>

        {/* Content */}
        <div style={{
          position: 'relative',
          zIndex: 2,
          padding: '60px 48px',
          maxWidth: '820px'
        }}>
          {/* Breadcrumb / Tag */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(246, 192, 66, 0.1)',
            border: '1px solid rgba(246, 192, 66, 0.3)',
            padding: '5px 14px',
            borderRadius: '20px',
            color: '#f6c042',
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '18px'
          }}>
            <Sparkles size={14} />
            <span>How 1meet Works • Official Summit Guide</span>
          </div>

          <TypewriterHeader
            as="h1"
            segments={[
              { text: 'Where Vision ' },
              { text: 'Meets Capital. ', className: 'gold-gradient-text' },
              { text: '0% Commission.' }
            ]}
            speed={38}
            delay={180}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.1rem, 4.2vw, 3.2rem)',
              lineHeight: 1.2,
              fontWeight: 800,
              color: '#ffffff',
              marginBottom: '18px'
            }}
          />

          <p style={{
            color: '#e5e7eb',
            fontSize: '1.02rem',
            lineHeight: 1.6,
            marginBottom: '14px'
          }}>
            Welcome to 1meet Change Life — India’s ultimate dealmaking ecosystem connecting verified businesses directly with active investors.
          </p>

          <p style={{
            color: '#9ca3af',
            fontSize: '0.92rem',
            lineHeight: 1.6,
            marginBottom: '28px'
          }}>
            Whether you are an investor looking for verified deal flow or an entrepreneur ready to pitch your venture on stage, our four-role architecture ensures transparency, efficiency, and zero middlemen cuts.
          </p>

          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <button
              onClick={onExploreCoupons}
              className="btn-gold"
              style={{ padding: '11px 26px', fontSize: '0.92rem' }}
            >
              <span>Explore Summit Passes</span>
              <ArrowRight size={16} />
            </button>
            <a
              href="#steps-timeline"
              className="btn-gold-outline"
              style={{ textDecoration: 'none', padding: '11px 22px' }}
            >
              <span>View Summit Workflow</span>
            </a>
          </div>
        </div>
      </section>

      {/* 6 Interactive Steps Timeline */}
      <section id="steps-timeline" style={{ marginBottom: '60px' }}>
        <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 40px' }}>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '2.1rem',
            color: '#ffffff',
            marginBottom: '8px'
          }}>
            The 1meet <span className="gold-gradient-text">Dealmaking Journey</span>
          </h2>
          <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>
            From claiming your role pass to shaking hands in private executive deal rooms.
          </p>
        </div>

        {/* Animated Connecting Gold Line (Desktop) */}
        <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto 36px', height: '2px', background: 'rgba(212, 175, 55, 0.15)', overflow: 'hidden' }}>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, transparent, #f6c042, transparent)',
              boxShadow: '0 0 12px #f6c042'
            }}
          />
        </div>

        {/* Steps Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
          gap: '24px'
        }}>
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6, borderColor: 'rgba(246, 192, 66, 0.7)' }}
              className="coupon-card"
              style={{
                padding: '28px 24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                border: '1px solid rgba(212, 175, 55, 0.25)',
                background: '#0d1017',
                borderRadius: '14px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)'
              }}
            >
              <div>
                {/* Header: Step Number & Icon */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '16px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '10px',
                      background: 'rgba(246, 192, 66, 0.12)',
                      border: '1px solid rgba(246, 192, 66, 0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {step.icon}
                    </div>
                    <span style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.4rem',
                      fontWeight: 800,
                      color: '#f6c042'
                    }}>
                      {step.number}
                    </span>
                  </div>

                  <span style={{
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    padding: '3px 8px',
                    borderRadius: '4px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    color: '#e5e7eb',
                    border: '1px solid rgba(255, 255, 255, 0.1)'
                  }}>
                    {step.tag}
                  </span>
                </div>

                <h3 style={{
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  marginBottom: '10px'
                }}>
                  {step.title}
                </h3>

                <p style={{
                  color: '#d1d5db',
                  fontSize: '0.88rem',
                  lineHeight: 1.55,
                  marginBottom: '12px'
                }}>
                  {step.desc}
                </p>

                {/* Items List if available */}
                {step.items && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px' }}>
                    {step.items.map((item, iIdx) => (
                      <div key={iIdx} style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        fontSize: '0.82rem',
                        color: '#9ca3af',
                        lineHeight: 1.45
                      }}>
                        <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#f6c042', marginTop: '6px', flexShrink: 0 }} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Secondary body text */}
                {step.body && (
                  <p style={{
                    color: '#9ca3af',
                    fontSize: '0.85rem',
                    lineHeight: 1.55,
                    marginBottom: '14px'
                  }}>
                    {step.body}
                  </p>
                )}
              </div>

              {/* Footer Note */}
              {step.footerNote && (
                <div style={{
                  borderTop: '1px dashed rgba(212, 175, 55, 0.25)',
                  paddingTop: '12px',
                  marginTop: '12px',
                  fontSize: '0.76rem',
                  color: '#d4af37',
                  fontStyle: 'italic',
                  lineHeight: 1.45
                }}>
                  {step.footerNote}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust & Transparency Feature Card */}
      <section className="how-it-works-trust-banner" style={{
        background: 'linear-gradient(135deg, #10131d 0%, #0a0c12 100%)',
        border: '1px solid rgba(212, 175, 55, 0.35)',
        borderRadius: '16px',
        padding: 'clamp(20px, 4vw, 40px)',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
        gap: '32px',
        alignItems: 'center',
        boxShadow: '0 20px 45px rgba(0, 0, 0, 0.7)'
      }}>
        <div>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: '#f6c042',
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '10px'
          }}>
            <ShieldCheck size={18} />
            <span>0% Commission • 100% Direct Verification</span>
          </div>

          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '2rem',
            color: '#ffffff',
            marginBottom: '14px'
          }}>
            Capital Direct to <span className="gold-gradient-text">Founders</span>
          </h2>

          <p style={{
            color: '#d1d5db',
            fontSize: '0.98rem',
            lineHeight: 1.6,
            marginBottom: '16px'
          }}>
            At 1meet, we eliminate middlemen and broker fees. Investors discover verified opportunities without paying finders fees, while business founders pitch their visions and keep 100% of the invested capital.
          </p>

          <p style={{
            color: '#9ca3af',
            fontSize: '0.9rem',
            lineHeight: 1.6,
            marginBottom: '24px'
          }}>
            Join thousands of active founders and high-net-worth investors transforming India's economic landscape.
          </p>

          {/* Highlight Quote */}
          <div style={{
            background: 'rgba(246, 192, 66, 0.08)',
            borderLeft: '4px solid #f6c042',
            borderRadius: '0 8px 8px 0',
            padding: '16px 20px',
            marginBottom: '24px'
          }}>
            <p style={{
              margin: 0,
              fontSize: '1rem',
              fontWeight: 700,
              color: '#ffffff',
              letterSpacing: '0.01em'
            }}>
              Zero commission. Complete transparency. Direct dealmaker handshakes.
            </p>
          </div>

          <button
            onClick={onExploreCoupons}
            className="btn-gold"
            style={{ padding: '12px 28px', fontSize: '0.95rem' }}
          >
            <span>Claim Your Summit Pass Now</span>
            <ArrowRight size={16} />
          </button>
        </div>

        {/* 3D Trust Shield Illustration */}
        <div style={{ textAlign: 'center' }}>
          <div style={{
            borderRadius: '14px',
            overflow: 'hidden',
            border: '2px solid rgba(212, 175, 55, 0.4)',
            boxShadow: '0 15px 35px rgba(0, 0, 0, 0.7), 0 0 25px rgba(246, 192, 66, 0.2)'
          }}>
            <img
              src="/hero-summit.jpg"
              alt="1meet Trust & Summit Dealmaking"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
          <p style={{
            margin: '10px 0 0',
            fontSize: '0.74rem',
            color: '#9ca3af',
            letterSpacing: '0.06em',
            textTransform: 'uppercase'
          }}>
            1MEET CERTIFIED SUMMIT DEALS
          </p>
        </div>
      </section>
    </div>
  );
}
