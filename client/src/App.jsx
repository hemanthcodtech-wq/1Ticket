import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import EventCard from './components/EventCard';
import UniversalCouponCard from './components/UniversalCouponCard';
import SplashScreen from './components/SplashScreen';
import LuxuryCursor from './components/LuxuryCursor';
import BookingModal from './components/BookingModal';
import TicketPassModal from './components/TicketPassModal';
import MyTicketsModal from './components/MyTicketsModal';
import NeonInfoModal from './components/NeonInfoModal';
import HowItWorksPage from './components/HowItWorksPage';
import FAQPage from './components/FAQPage';
import Footer from './components/Footer';
import LegalModal from './components/LegalModal';
import AdminLoginPage from './components/AdminLoginPage';
import AdminDashboard from './components/AdminDashboard';
import CouponDetailPage from './components/CouponDetailPage';
import ExploreCouponsPage from './components/ExploreCouponsPage';
import TypewriterHeader from './components/TypewriterHeader';
import { getApiUrl } from './config/api';
import {
  Search,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Headphones,
  Sparkles,
  Ticket,
  Home,
  Info,
  ChevronDown,
  Star,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  HelpCircle
} from 'lucide-react';

export default function App() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  // Derive initial tab from URL hash (e.g. #admin, #faq, #how-it-works, #explore, #coupon-detail) or localStorage
  const getInitialTab = () => {
    const hash = window.location.hash.replace('#', '').trim();
    if (hash.startsWith('coupon/')) {
      return 'coupon-detail';
    }
    if (['home', 'explore', 'how-it-works', 'faq', 'admin', 'my-passes', 'coupon-detail'].includes(hash)) {
      return hash;
    }
    const saved = localStorage.getItem('1meet_active_tab');
    if (saved && ['home', 'explore', 'how-it-works', 'faq', 'admin', 'my-passes', 'coupon-detail'].includes(saved)) {
      return saved;
    }
    return 'home';
  };

  const [activeTab, setActiveTabState] = useState(getInitialTab);
  const [detailCoupon, setDetailCoupon] = useState(null);
  const [openHomeFaqs, setOpenHomeFaqs] = useState({ 0: true, 1: true });

  const [showSplash, setShowSplash] = useState(() => {
    // Only show splash animation on first visit in the session
    const seen = sessionStorage.getItem('1meet_splash_seen');
    return !seen;
  });

  const handleSplashComplete = () => {
    sessionStorage.setItem('1meet_splash_seen', 'true');
    setShowSplash(false);
  };

  const toggleHomeFaq = (index) => {
    setOpenHomeFaqs(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const setActiveTab = (tab) => {
    setActiveTabState(tab);
    localStorage.setItem('1meet_active_tab', tab);
    if (window.location.hash !== `#${tab}`) {
      window.history.replaceState(null, '', `#${tab}`);
    }
  };

  // Sync tab with browser back/forward buttons
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').trim();
      if (hash.startsWith('coupon/')) {
        const cpnId = hash.replace('coupon/', '');
        const matched = coupons.find(c => c.id === cpnId);
        if (matched) {
          setDetailCoupon(matched);
        }
        setActiveTabState('coupon-detail');
        localStorage.setItem('1meet_active_tab', 'coupon-detail');
        return;
      }
      if (['home', 'explore', 'how-it-works', 'faq', 'admin', 'my-passes', 'coupon-detail'].includes(hash)) {
        setActiveTabState(hash);
        localStorage.setItem('1meet_active_tab', hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    // Ensure initial URL hash matches activeTab
    if (!window.location.hash) {
      window.history.replaceState(null, '', `#${activeTab}`);
    }
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [activeTab, coupons]);

  // Staff/Admin Auth state
  const [adminUser, setAdminUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('1meet_user') || 'null');
    } catch {
      return null;
    }
  });
  const [adminToken, setAdminToken] = useState(() => {
    return localStorage.getItem('1meet_token') || null;
  });

  // Search & Filter state matching hero bar
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedOfferType, setSelectedOfferType] = useState('All Offer Types');

  const [dbStatus, setDbStatus] = useState(null);
  const [bookings, setBookings] = useState([]);

  // Modals
  const [selectedCouponForOffer, setSelectedCouponForOffer] = useState(null);
  const [selectedCouponDetails, setSelectedCouponDetails] = useState(null);
  const [activeTicketPass, setActiveTicketPass] = useState(null);
  const [isMyTicketsOpen, setIsMyTicketsOpen] = useState(false);
  const [isNeonModalOpen, setIsNeonModalOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [activeLegalPolicy, setActiveLegalPolicy] = useState(null);

  // Fetch initial data
  const fetchDbStatus = async () => {
    try {
      const res = await fetch(getApiUrl('/api/health'));
      const data = await res.json();
      setDbStatus(data.database);
    } catch (err) {
      console.warn('API health check error:', err);
      setDbStatus({ isNeon: false, mode: 'demo', message: 'API connection pending or offline' });
    }
  };

  const fetchCoupons = async () => {
    try {
      setLoading(true);
      const res = await fetch(getApiUrl('/api/events'));
      const data = await res.json();
      if (data.success) {
        setCoupons(data.data);
        const hash = window.location.hash.replace('#', '').trim();
        if (hash.startsWith('coupon/')) {
          const cpnId = hash.replace('coupon/', '');
          const matched = data.data.find(c => c.id === cpnId);
          if (matched) {
            setDetailCoupon(matched);
            setActiveTabState('coupon-detail');
          }
        }
      }
    } catch (err) {
      console.error('Failed to fetch coupons:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchBookings = async () => {
    try {
      const res = await fetch(getApiUrl('/api/bookings'));
      const data = await res.json();
      if (data.success) {
        setBookings(data.data);
      }
    } catch (err) {
      console.error('Failed to fetch bookings:', err);
    }
  };

  useEffect(() => {
    fetchDbStatus();
    fetchCoupons();
    fetchBookings();
  }, []);

  // Filter coupons based on search and dropdowns
  const filteredCoupons = coupons.filter((c) => {
    const matchesSearch =
      searchQuery.trim() === '' ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.location && c.location.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (c.description && c.description.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      selectedCategory === 'All Categories' ||
      (c.category && c.category.toLowerCase().includes(selectedCategory.toLowerCase()));

    const matchesOfferType =
      selectedOfferType === 'All Offer Types' ||
      (c.offer_type && c.offer_type.toLowerCase().includes(selectedOfferType.toLowerCase()));

    return matchesSearch && matchesCategory && matchesOfferType;
  });

  const handleBookingSuccess = (newBooking) => {
    setSelectedCouponForOffer(null);
    setBookings((prev) => [newBooking, ...prev]);
    setActiveTicketPass(newBooking);
    fetchCoupons();
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#060709' }}>
      {/* Luxury Gold Desktop Cursor Accent */}
      <LuxuryCursor />

      {/* Cinematic Splash Animation on First Visit */}
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}

      {/* Navbar matching reference (Hidden inside Admin & Coordinator Dashboard) */}
      {!(activeTab === 'admin' && adminUser && adminToken) && (
        <Navbar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            if (tab === 'my-passes') setIsMyTicketsOpen(true);
          }}
          bookedCount={bookings.length}
          adminUser={adminUser}
        />
      )}

      {/* Tab Switcher: Admin Portal vs How It Works Page vs FAQ Page vs Home Page */}
      {activeTab === 'admin' ? (
        adminUser && adminToken ? (
          <AdminDashboard
            user={adminUser}
            token={adminToken}
            onLogout={() => {
              localStorage.removeItem('1meet_token');
              localStorage.removeItem('1meet_user');
              setAdminUser(null);
              setAdminToken(null);
              setActiveTab('home');
            }}
            onReturnHome={() => setActiveTab('home')}
          />
        ) : (
          <AdminLoginPage
            onLoginSuccess={(user, token) => {
              setAdminUser(user);
              setAdminToken(token);
            }}
            onBackToHome={() => setActiveTab('home')}
          />
        )
      ) : activeTab === 'how-it-works' ? (
        <HowItWorksPage
          onExploreCoupons={() => {
            setActiveTab('home');
            setTimeout(() => {
              const el = document.getElementById('explore-passes-section');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 50);
          }}
        />
      ) : activeTab === 'faq' ? (
        <FAQPage />
      ) : activeTab === 'explore' ? (
        <ExploreCouponsPage
          coupons={coupons}
          loading={loading}
          onSelectCoupon={(cpn) => {
            setDetailCoupon(cpn);
            setActiveTab('coupon-detail');
            window.history.pushState(null, '', `#coupon/${cpn.id}`);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : activeTab === 'coupon-detail' ? (
        <CouponDetailPage
          coupon={detailCoupon || coupons[0]}
          onBack={() => {
            setActiveTab('explore');
            window.history.pushState(null, '', '#explore');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onBookingSuccess={(booking) => {
            fetchBookings();
            setActiveTicketPass(booking);
          }}
        />
      ) : (
        <>
          {/* Main Hero Banner matching exact reference */}
          <section style={{
        position: 'relative',
        width: '100%',
        maxWidth: '1440px',
        margin: '0 auto',
        padding: '28px 24px 20px'
      }}>
        {/* Hero Card Container */}
        <div style={{
          position: 'relative',
          borderRadius: '28px',
          overflow: 'hidden',
          minHeight: '560px',
          border: '1.5px solid rgba(246, 192, 66, 0.4)',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.95), 0 0 50px rgba(246, 192, 66, 0.12)',
          background: 'radial-gradient(ellipse at top left, #1a150b 0%, #08090d 60%, #040507 100%)'
        }}>
          {/* Background Hero Summit Image */}
          <div style={{
            position: 'absolute',
            inset: 0,
            zIndex: 1
          }}>
            <img
              src="/hero-summit.jpg"
              alt="1meet Summit Delegates"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'right 25%',
                filter: 'contrast(1.08) brightness(0.92)'
              }}
            />
            {/* Multi-stage luxury cinematic gradient: deep black shadow across left, golden radial accent */}
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, rgba(6, 7, 10, 0.98) 0%, rgba(6, 7, 10, 0.92) 48%, rgba(6, 7, 10, 0.6) 72%, rgba(6, 7, 10, 0.25) 100%)'
            }} />
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(ellipse at 15% 30%, rgba(246, 192, 66, 0.14) 0%, transparent 60%)',
              pointerEvents: 'none'
            }} />
          </div>

          {/* Grid Layout: Left Content & Right Floating Cards */}
          <div className="hero-summit-grid" style={{
            position: 'relative',
            zIndex: 3,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
            gap: '36px',
            alignItems: 'center',
            padding: 'clamp(28px, 5vw, 64px) clamp(20px, 4vw, 54px)'
          }}>

            {/* Left Column: Headlines, Trust badges & Call to Action */}
            <div className="hero-left-content" style={{ maxWidth: '640px' }}>
              {/* Badge Strip */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="hero-badge-strip"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'rgba(246, 192, 66, 0.12)',
                  border: '1px solid rgba(246, 192, 66, 0.35)',
                  borderRadius: '30px',
                  padding: '5px 16px',
                  marginBottom: '20px'
                }}
              >
                <Sparkles size={14} color="#f6c042" />
                <span style={{ fontSize: '0.76rem', fontWeight: 800, letterSpacing: '0.14em', color: '#f6c042', textTransform: 'uppercase' }}>
                  CONNECT • NETWORK • GROW • 0% COMMISSION
                </span>
              </motion.div>

              {/* Main Headline */}
              <h1 className="hero-main-title" style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.1rem, 5.5vw, 4.2rem)',
                lineHeight: 1.1,
                fontWeight: 900,
                color: '#ffffff',
                marginBottom: '18px',
                letterSpacing: '-0.02em',
                textShadow: '0 4px 25px rgba(0, 0, 0, 0.9)'
              }}>
                Where Vision <span className="gold-gradient-text">Meets Capital.</span>
              </h1>

              {/* Subtitle */}
              <p className="hero-main-subtitle" style={{
                fontSize: 'clamp(0.94rem, 2vw, 1.15rem)',
                color: '#d1d5db',
                lineHeight: 1.65,
                marginBottom: '28px',
                maxWidth: '560px'
              }}>
                Investors (<strong style={{ color: '#f6c042' }}>₹5,000 to ₹500 Cr</strong>) meet verified businesses with <span style={{ color: '#4ade80', fontWeight: 800 }}>0% commission</span>. Free investor passes, paid business passes, and direct dealmaking.
              </p>

              {/* 3 Live Metric Counter Pills */}
              <div className="hero-metrics-row" style={{
                display: 'flex',
                gap: '14px',
                flexWrap: 'wrap',
                marginBottom: '28px',
                paddingBottom: '4px'
              }}>
                <div className="hero-metric-pill" style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(246, 192, 66, 0.25)',
                  borderRadius: '12px',
                  padding: '8px 16px',
                  display: 'flex',
                  flexDirection: 'column'
                }}>
                  <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#f6c042', fontFamily: 'monospace' }}>₹5K - ₹500Cr</span>
                  <span style={{ fontSize: '0.68rem', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Deal Size Range</span>
                </div>

                <div className="hero-metric-pill" style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(34, 197, 94, 0.3)',
                  borderRadius: '12px',
                  padding: '8px 16px',
                  display: 'flex',
                  flexDirection: 'column'
                }}>
                  <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#4ade80', fontFamily: 'monospace' }}>0%</span>
                  <span style={{ fontSize: '0.68rem', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Brokerage Fee</span>
                </div>

                <div className="hero-metric-pill" style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(246, 192, 66, 0.25)',
                  borderRadius: '12px',
                  padding: '8px 16px',
                  display: 'flex',
                  flexDirection: 'column'
                }}>
                  <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#ffffff', fontFamily: 'monospace' }}>1-on-1</span>
                  <span style={{ fontSize: '0.68rem', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Deal Pod Access</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="hero-cta-buttons" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '32px' }}>
                <motion.button
                  whileHover={{ scale: 1.04, boxShadow: '0 0 35px rgba(246, 192, 66, 0.65)' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    const el = document.getElementById('explore-passes-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn-gold hero-primary-btn"
                  style={{
                    padding: '14px 32px',
                    fontSize: '0.98rem',
                    fontWeight: 800,
                    borderRadius: '12px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    cursor: 'pointer',
                    boxShadow: '0 8px 24px rgba(246, 192, 66, 0.35)'
                  }}
                >
                  <span>Explore Summit Passes</span>
                  <ArrowRight size={17} />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveTab('how-it-works')}
                  className="btn-gold-outline hero-secondary-btn"
                  style={{
                    padding: '14px 24px',
                    fontSize: '0.94rem',
                    fontWeight: 700,
                    borderRadius: '12px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: 'rgba(255, 255, 255, 0.04)'
                  }}
                >
                  <Ticket size={17} color="#f6c042" />
                  <span>How It Works</span>
                </motion.button>
              </div>

              {/* Quick Search & Filter Bar */}
              <div
                className="hero-search-wrapper"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: 'rgba(10, 12, 18, 0.92)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  borderRadius: '14px',
                  border: '1.5px solid rgba(246, 192, 66, 0.35)',
                  padding: '6px 8px 6px 16px',
                  gap: '12px',
                  maxWidth: '560px',
                  boxShadow: '0 12px 30px rgba(0, 0, 0, 0.7)'
                }}
              >
                <Search size={18} color="#f6c042" style={{ flexShrink: 0 }} />
                <input
                  type="text"
                  placeholder="Search passes, ticket sizes, roles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    color: '#ffffff',
                    fontSize: '0.88rem',
                    outline: 'none'
                  }}
                />

                <div className="hero-search-vert-divider" style={{ width: '1px', height: '24px', background: 'rgba(255, 255, 255, 0.12)' }} />

                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#f6c042',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    outline: 'none',
                    minWidth: '135px'
                  }}
                >
                  <option value="All Categories" style={{ background: '#121620', color: '#fff' }}>All Roles</option>
                  <option value="Investor Passes" style={{ background: '#121620', color: '#f6c042' }}>Investors (Free)</option>
                  <option value="Business Passes" style={{ background: '#121620', color: '#f6c042' }}>Business (Paid)</option>
                </select>

                <button
                  onClick={() => {
                    const el = document.getElementById('explore-passes-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn-gold"
                  style={{
                    padding: '9px 20px',
                    fontSize: '0.86rem',
                    borderRadius: '8px'
                  }}
                >
                  <span>Filter</span>
                </button>
              </div>
            </div>

            {/* Right Column: Luxury Frosted 1meet Pass Showcase */}
            <div className="hero-right-card-wrap" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                style={{
                  background: 'rgba(14, 17, 24, 0.88)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1.8px solid rgba(246, 192, 66, 0.55)',
                  borderRadius: '22px',
                  padding: '28px 26px',
                  maxWidth: '380px',
                  width: '100%',
                  boxShadow: '0 25px 60px rgba(0, 0, 0, 0.9), 0 0 35px rgba(246, 192, 66, 0.25)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Light Sweep Animation */}
                <motion.div
                  animate={{ left: ['-100%', '200%'] }}
                  transition={{ duration: 4, repeat: Infinity, repeatDelay: 1, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    width: '60px',
                    background: 'linear-gradient(90deg, transparent, rgba(253, 224, 71, 0.3), transparent)',
                    transform: 'skewX(-25deg)',
                    pointerEvents: 'none'
                  }}
                />

                {/* Summit Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Sparkles size={16} color="#f6c042" />
                    <span style={{ fontFamily: 'var(--font-cinzel)', fontSize: '1.05rem', fontWeight: 900, color: '#ffffff', letterSpacing: '0.06em' }}>
                      1MEET SUMMIT
                    </span>
                  </div>
                  <span style={{
                    fontSize: '0.62rem',
                    fontWeight: 800,
                    background: 'rgba(34, 197, 94, 0.15)',
                    color: '#4ade80',
                    border: '1px solid rgba(34, 197, 94, 0.35)',
                    padding: '3px 8px',
                    borderRadius: '6px'
                  }}>
                    0% COMMISSION
                  </span>
                </div>

                {/* 2 Roles Quick Action Grid */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '18px' }}>
                  {/* Investor Pass */}
                  <motion.div
                    whileHover={{ scale: 1.02, backgroundColor: 'rgba(246, 192, 66, 0.16)', borderColor: 'rgba(74, 222, 128, 0.65)' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedCategory('Investor Passes');
                      const el = document.getElementById('explore-passes-section');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    style={{
                      background: 'rgba(246, 192, 66, 0.1)',
                      border: '1px solid rgba(246, 192, 66, 0.4)',
                      borderRadius: '12px',
                      padding: '12px 14px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      cursor: 'pointer',
                      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.25)',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#ffffff' }}>🎟️ Investor VIP Pass</div>
                      <div style={{ fontSize: '0.74rem', color: '#9ca3af', marginTop: '2px' }}>Access Vetted Deals • VIP Lounge</div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px', flexShrink: 0 }}>
                      <span style={{ fontSize: '0.76rem', fontWeight: 900, color: '#4ade80' }}>FREE ₹0</span>
                      <span style={{
                        fontSize: '0.68rem',
                        fontWeight: 800,
                        color: '#060709',
                        background: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
                        padding: '3px 9px',
                        borderRadius: '999px',
                        boxShadow: '0 0 12px rgba(74, 222, 128, 0.45)',
                        letterSpacing: '0.02em',
                        whiteSpace: 'nowrap'
                      }}>
                        Click Here ➔
                      </span>
                    </div>
                  </motion.div>

                  {/* Businessman Pass */}
                  <motion.div
                    whileHover={{ scale: 1.02, backgroundColor: 'rgba(246, 192, 66, 0.12)', borderColor: 'rgba(246, 192, 66, 0.65)' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedCategory('Business Passes');
                      const el = document.getElementById('explore-passes-section');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(246, 192, 66, 0.28)',
                      borderRadius: '12px',
                      padding: '12px 14px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      cursor: 'pointer',
                      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.25)',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#ffffff' }}>💼 Business Man Pass</div>
                      <div style={{ fontSize: '0.74rem', color: '#9ca3af', marginTop: '2px' }}>Pitch Live • Stall & Directory</div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px', flexShrink: 0 }}>
                      <span style={{ fontSize: '0.76rem', fontWeight: 900, color: '#f6c042' }}>₹499 / mo</span>
                      <span style={{
                        fontSize: '0.68rem',
                        fontWeight: 800,
                        color: '#060709',
                        background: 'linear-gradient(135deg, #fde047 0%, #f6c042 100%)',
                        padding: '3px 9px',
                        borderRadius: '999px',
                        boxShadow: '0 0 12px rgba(246, 192, 66, 0.45)',
                        letterSpacing: '0.02em',
                        whiteSpace: 'nowrap'
                      }}>
                        Click Here ➔
                      </span>
                    </div>
                  </motion.div>
                </div>

                {/* Trust Footer */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderTop: '1px dashed rgba(212, 175, 55, 0.3)',
                  paddingTop: '12px',
                  fontSize: '0.76rem',
                  color: '#9ca3af'
                }}>
                  <span>Ticket Size: <strong style={{ color: '#f6c042' }}>₹5K to ₹500 Cr+</strong></span>
                  <span style={{ color: '#4ade80', fontWeight: 700 }}>● Instant QR Pass</span>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* Explore Exclusive Coupons Section */}
      <section
        id="explore-passes-section"
        style={{
          width: '100%',
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '24px 24px 36px'
        }}
      >
        {/* Section Heading matching reference */}
        <div style={{ marginBottom: '24px' }}>
          <div className="section-heading-row" style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <TypewriterHeader
              as="h2"
              text="Explore Exclusive Passes"
              speed={42}
              delay={200}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.5rem, 4vw, 1.9rem)',
                fontWeight: 700,
                color: '#f6c042',
                margin: 0
              }}
            />
            <div className="heading-accent-line" style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#f6c042' }}>
              <div style={{ width: '40px', height: '1px', background: 'rgba(212, 175, 55, 0.4)' }} />
              <div style={{ width: '6px', height: '6px', transform: 'rotate(45deg)', background: '#f6c042' }} />
              <div style={{ width: '40px', height: '1px', background: 'rgba(212, 175, 55, 0.4)' }} />
            </div>
          </div>
          <p style={{
            fontSize: '0.9rem',
            color: '#9ca3af',
            marginTop: '6px'
          }}>
            Select your summit role: Free VIP admission for Investors (₹0) or official Pitch & Exhibition Pass for Business Founders.
          </p>
        </div>

        {/* Category Filters with sliding active indicator: ONLY Investors & Business Man */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '28px',
          paddingBottom: '4px'
        }}>
          {[
            { label: 'All Passes', value: 'All Categories' },
            { label: '🎟️ Investors (Free ₹0)', value: 'Investor Passes' },
            { label: '💼 Business Man (Paid)', value: 'Business Passes' }
          ].map((cat) => {
            const active = selectedCategory.toLowerCase() === cat.value.toLowerCase();
            return (
              <motion.button
                key={cat.value}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedCategory(cat.value)}
                style={{
                  position: 'relative',
                  background: active
                    ? 'linear-gradient(135deg, #f6c042 0%, #ca8a04 100%)'
                    : 'rgba(255, 255, 255, 0.04)',
                  color: active ? '#000000' : '#d1d5db',
                  border: active ? '1px solid #f6c042' : '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '30px',
                  padding: '9px 20px',
                  fontSize: '0.86rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: active ? '0 4px 18px rgba(246, 192, 66, 0.35)' : 'none'
                }}
              >
                {cat.label}
              </motion.button>
            );
          })}
        </div>

        {/* 5 Passes Row with Reusable Universal Pass Template */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#f6c042' }}>
            <p>Loading exclusive summit passes...</p>
          </div>
        ) : filteredCoupons.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            background: '#0d0f15',
            borderRadius: '12px',
            border: '1px dashed rgba(212, 175, 55, 0.3)'
          }}>
            <p style={{ color: '#d1d5db', fontSize: '1rem', marginBottom: '12px' }}>
              No passes found matching your query.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All Categories');
                setSelectedOfferType('All Offer Types');
              }}
              className="btn-gold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="coupons-grid">
            {filteredCoupons.map((coupon, cIdx) => (
              <UniversalCouponCard
                key={coupon.id}
                coupon={coupon}
                theme={cIdx % 2 === 0 ? 'black' : 'black'}
                onSelectOffer={(cpn) => {
                  setDetailCoupon(cpn);
                  setActiveTab('coupon-detail');
                  window.history.pushState(null, '', `#coupon/${cpn.id}`);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onSelectDetails={(cpn) => {
                  setActiveTicketPass({
                    ...cpn,
                    ticket_code: `1TKT-${(cpn.id || 'PASS').toUpperCase()}`,
                    event_title: cpn.title,
                    customer_name: 'Preview Holder',
                    total_price: cpn.price
                  });
                }}
              />
            ))}
          </div>
        )}
      </section>

      {/* Bottom Trust & Feature Bar matching reference */}
      <section
        id="trust-features-section"
        style={{
          width: '100%',
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '10px 24px 40px'
        }}
      >
        <div style={{
          background: 'rgba(13, 15, 21, 0.85)',
          border: '1px solid rgba(212, 175, 55, 0.25)',
          borderRadius: '12px',
          padding: '22px 32px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '24px',
          alignItems: 'center'
        }}>
          {/* Feature 1 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '8px',
              background: 'rgba(246, 192, 66, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#f6c042'
            }}>
              <ShieldCheck size={20} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.92rem', fontWeight: 700, margin: '0 0 2px', color: '#ffffff' }}>
                Secure Booking
              </h4>
              <p style={{ margin: 0, fontSize: '0.74rem', color: '#9ca3af' }}>
                Your transactions are 100% safe & secure.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '8px',
              background: 'rgba(246, 192, 66, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#f6c042'
            }}>
              <CheckCircle2 size={20} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.92rem', fontWeight: 700, margin: '0 0 2px', color: '#ffffff' }}>
                Verified Offers
              </h4>
              <p style={{ margin: 0, fontSize: '0.74rem', color: '#9ca3af' }}>
                Only genuine & trusted offers.
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '8px',
              background: 'rgba(246, 192, 66, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#f6c042'
            }}>
              <FileText size={20} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.92rem', fontWeight: 700, margin: '0 0 2px', color: '#ffffff' }}>
                Clear Terms
              </h4>
              <p style={{ margin: 0, fontSize: '0.74rem', color: '#9ca3af' }}>
                No hidden charges. Full transparency.
              </p>
            </div>
          </div>

          {/* Feature 4 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '8px',
              background: 'rgba(246, 192, 66, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#f6c042'
            }}>
              <Headphones size={20} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.92rem', fontWeight: 700, margin: '0 0 2px', color: '#ffffff' }}>
                24/7 Customer Support
              </h4>
              <p style={{ margin: 0, fontSize: '0.74rem', color: '#9ca3af' }}>
                We're here to help, anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Story - About 1meet Change Life */}
      <section
        id="overview-story-section"
        style={{
          width: '100%',
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '20px 24px 60px'
        }}
      >
        <div className="story-grid-container">
          {/* Left Column: Story, Philosophy & 4 Highlights */}
          <div>
            <div style={{ marginBottom: '6px' }}>
              <span style={{
                fontSize: '0.76rem',
                fontWeight: 800,
                letterSpacing: '0.14em',
                color: '#f6c042',
                textTransform: 'uppercase',
                display: 'inline-block'
              }}>
                OVERVIEW & STORY
              </span>
            </div>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem, 3.2vw, 2.6rem)',
              fontWeight: 800,
              color: '#ffffff',
              margin: '0 0 22px',
              letterSpacing: '-0.01em',
              lineHeight: 1.15
            }}>
              ABOUT <span className="gold-gradient-text">1MEET</span>
            </h2>

            <div style={{
              background: '#0d1017',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '16px',
              padding: '32px 30px',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.65)'
            }}>
              <p style={{ fontSize: '0.94rem', color: '#e5e7eb', lineHeight: 1.7, margin: '0 0 16px' }}>
                Presented by <strong style={{ color: '#f6c042', fontWeight: 700 }}>1meet Change Life</strong>, India's premier summit and dealmaking network where capital allocators and high-impact businesses converge.
              </p>
              <p style={{ fontSize: '0.91rem', color: '#9ca3af', lineHeight: 1.7, margin: '0 0 16px' }}>
                Created with a transformative vision to eliminate middlemen and traditional brokerage barriers, 1meet enables verified businesses — from neighborhood vendors and regional retailers to high-growth tech innovators and industrial manufacturers — to pitch directly to active angel investors and venture funds allocating from ₹5,000 to ₹500 Cr+.
              </p>
              <p style={{ fontSize: '0.91rem', color: '#9ca3af', lineHeight: 1.7, margin: '0 0 16px' }}>
                With a strict <strong style={{ color: '#4ade80' }}>0% Commission policy</strong>, every single rupee of capital pledged during our summits goes straight into enterprise growth, inventory expansion, and technological scale.
              </p>
              <p style={{ fontSize: '0.91rem', color: '#9ca3af', lineHeight: 1.7, margin: '0 0 24px' }}>
                Through an orchestrated 4-tier ecosystem — <strong style={{ color: '#f6c042' }}>Investors (Free Pass)</strong>, <strong style={{ color: '#f6c042' }}>Business Owners (Paid Pass)</strong>, <strong style={{ color: '#f6c042' }}>Coordinators</strong>, and <strong style={{ color: '#f6c042' }}>Admins</strong> — 1meet creates an authentic, transparent bridge for sustainable growth.
              </p>

              {/* 2x2 Feature Highlights */}
              <div className="story-highlights-grid">
                <div style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(212, 175, 55, 0.22)',
                  borderRadius: '10px',
                  padding: '16px 18px',
                  boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.04)'
                }}>
                  <h4 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    color: '#f6c042',
                    margin: '0 0 6px',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase'
                  }}>
                    0% Brokerage & Commission
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: '#9ca3af', lineHeight: 1.5, margin: 0 }}>
                    Keep 100% of your capital. 1meet takes zero fees or cut from any direct investments closed on the platform.
                  </p>
                </div>

                <div style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(212, 175, 55, 0.22)',
                  borderRadius: '10px',
                  padding: '16px 18px',
                  boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.04)'
                }}>
                  <h4 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    color: '#f6c042',
                    margin: '0 0 6px',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase'
                  }}>
                    Ticket Sizes: ₹5K to ₹500 Cr+
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: '#9ca3af', lineHeight: 1.5, margin: 0 }}>
                    From micro seed funding for micro-enterprises to institutional growth rounds for large manufacturers.
                  </p>
                </div>

                <div style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(212, 175, 55, 0.22)',
                  borderRadius: '10px',
                  padding: '16px 18px',
                  boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.04)'
                }}>
                  <h4 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    color: '#f6c042',
                    margin: '0 0 6px',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase'
                  }}>
                    Free Passes for Capital Allocators
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: '#9ca3af', lineHeight: 1.5, margin: 0 }}>
                    Zero friction for active angel investors, venture funds, and HNIs with exclusive VIP deal lounge access.
                  </p>
                </div>

                <div style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(212, 175, 55, 0.22)',
                  borderRadius: '10px',
                  padding: '16px 18px',
                  boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.04)'
                }}>
                  <h4 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    color: '#f6c042',
                    margin: '0 0 6px',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase'
                  }}>
                    Guaranteed Live Pitch Opportunities
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: '#9ca3af', lineHeight: 1.5, margin: 0 }}>
                    Business pass holders pitch on live summit stages, gain 24/7 directory presence, and exhibition stalls.
                  </p>
                </div>
              </div>

              {/* Tagline Banner */}
              <div style={{
                background: 'rgba(246, 192, 66, 0.06)',
                border: '1px solid rgba(246, 192, 66, 0.25)',
                borderRadius: '10px',
                padding: '16px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px'
              }}>
                <h4 style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.02rem',
                  color: '#ffffff',
                  margin: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <Sparkles size={16} color="#f6c042" />
                  <span>1meet. Change Life.</span>
                </h4>
                <p style={{ fontSize: '0.84rem', color: '#d1d5db', lineHeight: 1.6, margin: 0 }}>
                  At 1meet, one handshake can change everything. Join thousands of visionary leaders and capital providers shaping India’s future.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Platform Information, Contact & Google Maps */}
          <div>
            <div style={{
              background: '#0d1017',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '16px',
              padding: '28px 24px',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.65)',
              display: 'flex',
              flexDirection: 'column',
              gap: '18px'
            }}>
              {/* Header with Star and Badge */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Star size={18} color="#f6c042" />
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', color: '#ffffff', margin: 0, fontWeight: 700 }}>
                    PLATFORM & VENUE DESK
                  </h3>
                </div>
                <span style={{
                  background: 'rgba(246, 192, 66, 0.1)',
                  border: '1px solid rgba(246, 192, 66, 0.35)',
                  color: '#f6c042',
                  borderRadius: '20px',
                  padding: '3px 10px',
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase'
                }}>
                  OFFICIAL ACCESS
                </span>
              </div>

              {/* Contact and Info rows */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <Mail size={16} color="#f6c042" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '0.72rem', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Official Email Desk</div>
                    <a href="mailto:1meetchangelife@gmail.com" style={{ fontSize: '0.88rem', color: '#ffffff', fontWeight: 600, textDecoration: 'none' }}>
                      1meetchangelife@gmail.com
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <Phone size={16} color="#f6c042" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '0.72rem', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Helpline & Support</div>
                    <a href="tel:+919396430548" style={{ fontSize: '0.94rem', color: '#f6c042', fontWeight: 700, textDecoration: 'none' }}>
                      +91 93964 30548
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <MapPin size={16} color="#f6c042" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '0.72rem', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Venue Location</div>
                    <div style={{ fontSize: '0.86rem', color: '#ffffff', fontWeight: 600 }}>
                      White House Convention, Mahabubnagar
                    </div>
                  </div>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div style={{
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid rgba(212, 175, 55, 0.25)',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.4)'
              }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3820.3357744141426!2d78.05516505075678!3d16.7599621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bca2f79671b12e5%3A0xf93387087e69a3fc!2sWhite%20House%20Convention!5e0!3m2!1sen!2sin!4v1791799530896!5m2!1sen!2sin"
                  width="100%"
                  height="220"
                  style={{ border: 0, display: 'block' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="White House Convention Google Map"
                />
              </div>

              {/* Book Passes CTA matching screenshot */}
              <button
                onClick={() => {
                  setActiveTab('explore');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-gold"
                style={{
                  width: '100%',
                  padding: '13px',
                  fontSize: '0.88rem',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  borderRadius: '8px',
                  boxShadow: '0 8px 24px rgba(246, 192, 66, 0.35)',
                  cursor: 'pointer'
                }}
              >
                <span>BOOK PASSES NOW</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Most Important FAQs Section (Directly Below Overview & Story) */}
      <section
        id="important-faqs-section"
        style={{
          width: '100%',
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '10px 24px 70px'
        }}
      >
        <div style={{
          background: 'radial-gradient(ellipse at top, rgba(246, 192, 66, 0.05) 0%, rgba(13, 16, 23, 0.85) 70%)',
          border: '1px solid rgba(212, 175, 55, 0.22)',
          borderRadius: '20px',
          padding: '44px 32px',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7)'
        }}>
          {/* Section Header */}
          <div style={{ textAlign: 'center', maxWidth: '740px', margin: '0 auto 36px' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(246, 192, 66, 0.1)',
              border: '1px solid rgba(246, 192, 66, 0.3)',
              borderRadius: '20px',
              padding: '4px 14px',
              color: '#f6c042',
              fontSize: '0.74rem',
              fontWeight: 800,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '10px'
            }}>
              <HelpCircle size={13} />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem, 3.2vw, 2.5rem)',
              color: '#ffffff',
              margin: '0 0 10px',
              letterSpacing: '-0.01em',
              lineHeight: 1.2
            }}>
              EVERYTHING YOU <span className="gold-gradient-text">NEED TO KNOW</span>
            </h2>
            <p style={{ color: '#9ca3af', fontSize: '0.9rem', margin: 0, lineHeight: 1.6 }}>
              Quick answers to the most important questions about booking passes, QR redemption, and payments.
            </p>
          </div>

          {/* Interactive Accordion Items */}
          <div style={{
            maxWidth: '920px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            {[
              {
                q: 'What is 1meet Change Life and how do summits work?',
                a: '1meet is India’s premier capital networking platform connecting verified businesses directly with active investors allocating from ₹5,000 to ₹500 Cr+. Investors get free VIP passes, while business founders get guaranteed live pitching slots with 0% brokerage.'
              },
              {
                q: 'Are Investor passes really 100% free?',
                a: 'Yes. Accredited investors, angels, and venture funds receive complimentary VIP entry (₹0) to evaluate curated deals, attend private presentations, and conduct 1-on-1 handshakes.'
              },
              {
                q: 'What is included in the Business Man Summit Pass?',
                a: 'The Business Man Pass (₹499) gives entrepreneurs a guaranteed live pitching slot before active investors, an on-ground exhibition stall, 24/7 business directory visibility, and access to private deal pods.'
              },
              {
                q: 'Can I register multiple founders or executive team members?',
                a: 'Yes! When registering multiple passes, our checkout prompts you for the names and contact details of all co-founders and team delegates so each attendee receives a distinct, verified QR credential.'
              },
              {
                q: 'How does check-in work on summit day?',
                a: 'Simply present your digital pass QR on your mobile phone or printout at the registration counter. Dedicated summit Coordinators scan and verify your pass in real-time for fast-track badge collection.'
              },
              {
                q: 'Which payment methods are accepted and is transaction data secure?',
                a: 'We support all major payment methods including UPI (Google Pay, PhonePe, Paytm), Credit/Debit Cards, and NetBanking through bank-grade 256-bit SSL encrypted gateways.'
              },
              {
                q: 'Who do I contact if I have questions or need summit assistance?',
                a: 'Our dedicated summit desk is available via direct helpline at +91 93964 30548 and email at 1meetchangelife@gmail.com. You can also visit our registration counter at the summit venue.'
              }
            ].map((faq, idx) => {
              const isOpen = !!openHomeFaqs[idx];
              return (
                <div
                  key={idx}
                  style={{
                    background: isOpen ? '#141824' : '#0e111a',
                    border: isOpen ? '1px solid rgba(246, 192, 66, 0.4)' : '1px solid rgba(255, 255, 255, 0.07)',
                    borderRadius: '12px',
                    transition: 'all 0.25s ease',
                    overflow: 'hidden',
                    boxShadow: isOpen ? '0 10px 25px rgba(0, 0, 0, 0.5)' : 'none'
                  }}
                >
                  <button
                    type="button"
                    onClick={() => toggleHomeFaq(idx)}
                    style={{
                      width: '100%',
                      padding: '18px 22px',
                      background: 'transparent',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      textAlign: 'left',
                      cursor: 'pointer',
                      gap: '16px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        background: isOpen ? '#f6c042' : 'rgba(255, 255, 255, 0.06)',
                        color: isOpen ? '#000000' : '#9ca3af',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        flexShrink: 0
                      }}>
                        {idx + 1}
                      </span>
                      <span style={{
                        fontSize: '0.96rem',
                        fontWeight: 700,
                        color: isOpen ? '#f6c042' : '#ffffff',
                        transition: 'color 0.2s ease'
                      }}>
                        {faq.q}
                      </span>
                    </div>
                    <div style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.25s ease',
                      color: isOpen ? '#f6c042' : '#9ca3af',
                      flexShrink: 0
                    }}>
                      <ChevronDown size={18} />
                    </div>
                  </button>

                  {isOpen && (
                    <div style={{
                      padding: '0 22px 20px 60px',
                      color: '#d1d5db',
                      fontSize: '0.88rem',
                      lineHeight: 1.7,
                      borderTop: '1px solid rgba(255, 255, 255, 0.04)',
                      paddingTop: '12px'
                    }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Footer Callout to Full FAQ Page */}
          <div style={{
            marginTop: '36px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px'
          }}>
            <p style={{ color: '#9ca3af', fontSize: '0.86rem', margin: 0 }}>
              Need more details regarding campaign terms, winner selection, or coordinator verification?
            </p>
            <button
              onClick={() => {
                setActiveTab('faq');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="btn-gold-outline"
              style={{
                padding: '10px 22px',
                fontSize: '0.84rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontWeight: 700
              }}
            >
              <span>Explore All 25+ FAQs in Help Center</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>
        </>
      )}

      {/* Booking / Claim Offer Modal */}
      {selectedCouponForOffer && (
        <BookingModal
          coupon={selectedCouponForOffer}
          onClose={() => setSelectedCouponForOffer(null)}
          onSuccess={handleBookingSuccess}
        />
      )}

      {/* Coupon Details Modal */}
      {selectedCouponDetails && (
        <div className="modal-overlay" onClick={() => setSelectedCouponDetails(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
            <div style={{ position: 'relative' }}>
              <img
                src={selectedCouponDetails.image_url}
                alt={selectedCouponDetails.title}
                style={{ width: '100%', height: '240px', objectFit: 'cover' }}
              />
              <div style={{
                position: 'absolute',
                top: '14px',
                left: '14px',
                background: 'rgba(185, 28, 28, 0.9)',
                color: '#fff',
                fontSize: '0.7rem',
                fontWeight: 800,
                padding: '4px 10px',
                borderRadius: '4px'
              }}>
                {selectedCouponDetails.badge || 'SUMMIT PASS'}
              </div>
            </div>

            <div style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1.4rem', color: '#ffffff', marginBottom: '8px' }}>
                {selectedCouponDetails.title}
              </h3>
              <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '20px' }}>
                {selectedCouponDetails.description}
              </p>

              <div style={{
                background: 'rgba(246, 192, 66, 0.06)',
                border: '1px solid rgba(246, 192, 66, 0.25)',
                borderRadius: '8px',
                padding: '14px',
                marginBottom: '20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'block' }}>PASS PRICE</span>
                  <span style={{ fontSize: '1.3rem', fontWeight: 800, color: '#f6c042' }}>
                    ₹{Number(selectedCouponDetails.price).toLocaleString('en-IN')}
                  </span>
                </div>
                <button
                  onClick={() => {
                    const cpn = selectedCouponDetails;
                    setSelectedCouponDetails(null);
                    setSelectedCouponForOffer(cpn);
                  }}
                  className="btn-gold"
                  style={{ padding: '10px 24px' }}
                >
                  Claim This Pass
                </button>
              </div>

              <div style={{ textAlign: 'right' }}>
                <button
                  onClick={() => setSelectedCouponDetails(null)}
                  className="btn-gold-outline"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ticket Pass / Success Pass Modal */}
      {activeTicketPass && (
        <TicketPassModal
          booking={activeTicketPass}
          onClose={() => setActiveTicketPass(null)}
        />
      )}

      {/* My Tickets / Coupons Modal */}
      {isMyTicketsOpen && (
        <MyTicketsModal
          bookings={bookings}
          onClose={() => setIsMyTicketsOpen(false)}
          onSelectPass={(b) => {
            setIsMyTicketsOpen(false);
            setActiveTicketPass(b);
          }}
          onViewTicket={(b) => {
            setIsMyTicketsOpen(false);
            setActiveTicketPass(b);
          }}
          onRefresh={fetchBookings}
        />
      )}

      {/* Neon DB Info Modal */}
      {isNeonModalOpen && (
        <NeonInfoModal
          dbStatus={dbStatus}
          onClose={() => setIsNeonModalOpen(false)}
          onRefresh={fetchDbStatus}
        />
      )}

      {/* Sign In Modal */}
      {isSignInOpen && (
        <div className="modal-overlay" onClick={() => setIsSignInOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '420px', padding: '28px' }}>
            <h3 style={{ fontSize: '1.35rem', color: '#ffffff', marginBottom: '8px' }}>Sign In to 1meet</h3>
            <p style={{ color: '#9ca3af', fontSize: '0.82rem', marginBottom: '20px' }}>
              Access your verified summit passes, live pitch slots, and dealmaker credentials.
            </p>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                width: '100%',
                padding: '12px 14px',
                background: '#151922',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                borderRadius: '6px',
                color: '#fff',
                marginBottom: '14px',
                fontSize: '0.9rem'
              }}
            />
            <button
              onClick={() => {
                alert('Signed in successfully with demo profile!');
                setIsSignInOpen(false);
              }}
              className="btn-gold"
              style={{ width: '100%', padding: '12px', marginBottom: '10px' }}
            >
              Continue
            </button>
            <button
              onClick={() => setIsSignInOpen(false)}
              className="btn-gold-outline"
              style={{ width: '100%', padding: '10px', justifyContent: 'center' }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Legal & Policy Center Modal */}
      {activeLegalPolicy && (
        <LegalModal
          activeTab={activeLegalPolicy}
          onClose={() => setActiveLegalPolicy(null)}
        />
      )}

      {/* Global Footer (Hidden inside Admin & Coordinator Dashboard) */}
      {!(activeTab === 'admin' && adminUser && adminToken) && (
        <Footer
          onNavigate={(tab) => {
            setActiveTab(tab);
            if (tab === 'my-passes') setIsMyTicketsOpen(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenLegal={(policyId) => setActiveLegalPolicy(policyId)}
        />
      )}

      {/* Mobile Sticky Booking Bar (Only on Home Page, < 900px) */}
      {activeTab === 'home' && !isSignInOpen && !activeTicketPass && !isMyTicketsOpen && (
        <div className="home-mobile-sticky-bar">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f6c042', display: 'inline-block', boxShadow: '0 0 8px rgba(246, 192, 66, 0.8)' }} />
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#e5e7eb', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                06/12/2026
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '5px' }}>
              <span style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff' }}>
                ₹499
              </span>
              <span style={{ fontSize: '0.78rem', color: '#9ca3af', fontWeight: 500 }}>
                onwards
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveTab('explore');
              window.location.hash = '#explore';
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            style={{
              padding: '11px 22px',
              fontSize: '0.84rem',
              fontWeight: 800,
              letterSpacing: '0.04em',
              borderRadius: '9999px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'linear-gradient(135deg, #f6c042 0%, #eab308 50%, #d97706 100%)',
              color: '#000000',
              border: 'none',
              boxShadow: '0 4px 18px rgba(246, 192, 66, 0.45)',
              cursor: 'pointer'
            }}
          >
            <Ticket size={16} strokeWidth={2.4} />
            <span>BOOK PASSES</span>
            <ArrowRight size={16} strokeWidth={2.4} />
          </button>
        </div>
      )}
    </div>
  );
}
