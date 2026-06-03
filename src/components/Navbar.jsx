import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MiniBurgerIcon = ({ size = 28, style }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 32 32" 
    width={size} 
    height={size} 
    style={{ display: 'inline-block', verticalAlign: 'middle', ...style }}
  >
    {/* Top Bun */}
    <path d="M4,13 C4,6 28,6 28,13 Z" fill="var(--primary)" />
    {/* Sesame seeds */}
    <circle cx="10" cy="10" r="0.7" fill="#FFF" opacity="0.8"/>
    <circle cx="16" cy="9" r="0.7" fill="#FFF" opacity="0.8"/>
    <circle cx="22" cy="10" r="0.7" fill="#FFF" opacity="0.8"/>
    <circle cx="13" cy="11" r="0.7" fill="#FFF" opacity="0.8"/>
    <circle cx="19" cy="11" r="0.7" fill="#FFF" opacity="0.8"/>
    {/* Lettuce */}
    <path d="M3,14 C6,13.5 8,15.5 11,14 C14,12.5 18,15 21,14 C24,13 26,14.5 29,14 C29,15.5 28,16.5 27,16.5 L5,16.5 C4,16.5 3,15.5 3,14 Z" fill="#2E7D32" />
    {/* Cheese */}
    <path d="M3.5,17 L28.5,17 L25.5,21.5 L22.5,17.5 L9.5,17.5 L6.5,21.5 Z" fill="var(--secondary)" />
    {/* Patty */}
    <rect x="4" y="19" width="24" height="4.5" rx="2" fill="#4A2E2B" />
    {/* Bottom Bun */}
    <path d="M4,24.5 L28,24.5 C28,29.5 4,29.5 4,24.5 Z" fill="var(--primary)" />
  </svg>
);

const Navbar = ({ cartCount, onCartClick, onOrderClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      const sections = ['home', 'about', 'menu', 'why-us', 'gallery', 'reviews', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Menu', id: 'menu' },
    { name: 'Why Us', id: 'why-us' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Reviews', id: 'reviews' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: isScrolled ? '70px' : '90px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 4%',
        zIndex: 1000,
        backgroundColor: isScrolled ? 'rgba(8, 8, 8, 0.82)' : 'rgba(8, 8, 8, 0.45)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid rgba(255, 255, 255, 0.02)',
        transition: 'height 0.4s cubic-bezier(0.25, 0.8, 0.25, 1), background-color 0.4s, border-bottom 0.4s, backdrop-filter 0.4s',
      }}
    >
      {/* Brand Logo */}
      <a
        href="#home"
        onClick={(e) => handleLinkClick(e, 'home')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontWeight: 900,
          fontSize: '1.45rem',
          fontFamily: 'var(--font-display)',
          color: '#fff',
          textTransform: 'uppercase',
          letterSpacing: '-0.03em',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center' }}>
          <MiniBurgerIcon size={28} style={{ filter: 'drop-shadow(0 0 8px rgba(255, 107, 0, 0.45))' }} />
        </span>
        CAMP <span style={{ color: 'var(--secondary)' }}>BURGER</span>
      </a>

      {/* Desktop navigation */}
      <ul
        style={{
          display: 'none',
          alignItems: 'center',
          gap: '2.25rem',
          listStyle: 'none',
        }}
        className="desktop-menu"
      >
        {navLinks.map((link) => (
          <li key={link.id}>
            <a
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 500,
                fontSize: '0.95rem',
                color: activeSection === link.id ? 'var(--secondary)' : 'var(--text-secondary)',
                letterSpacing: '0.02em',
                transition: 'color var(--transition-fast)',
                position: 'relative',
                padding: '6px 0',
                display: 'block',
              }}
            >
              {link.name}
              <motion.span
                layoutId="activeUnderline"
                style={{
                  position: 'absolute',
                  bottom: '-4px',
                  left: 0,
                  right: 0,
                  height: '2px',
                  backgroundColor: 'var(--secondary)',
                  borderRadius: '2px',
                  display: activeSection === link.id ? 'block' : 'none',
                }}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            </a>
          </li>
        ))}
      </ul>

      {/* Action triggers */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        {/* Cart trigger button */}
        <motion.button
          onClick={onCartClick}
          whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 81, 0, 0.12)', borderColor: 'var(--primary)' }}
          whileTap={{ scale: 0.95 }}
          aria-label="Open Cart"
          style={{
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            width: '46px',
            height: '46px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            cursor: 'pointer',
            position: 'relative',
            transition: 'border-color 0.2s, background-color 0.2s',
          }}
        >
          <ShoppingBag size={19} />
          <AnimatePresence>
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  backgroundColor: 'var(--primary)',
                  color: 'white',
                  fontSize: '0.72rem',
                  fontWeight: 'bold',
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 10px rgba(255, 81, 0, 0.5)',
                }}
              >
                {cartCount}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Navigation action CTA */}
        <motion.button
          onClick={onOrderClick}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="btn btn-primary"
          style={{
            display: 'none',
            padding: '0.65rem 1.6rem',
            fontSize: '0.85rem',
            border: 'none',
          }}
          id="nav-cta"
        >
          Order Now
        </motion.button>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
          style={{
            display: 'flex',
            background: 'transparent',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            padding: '8px',
          }}
          className="mobile-toggle"
        >
          {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile drawer with slide animations */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="glass"
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              display: 'flex',
              flexDirection: 'column',
              padding: '1.5rem 2rem',
              gap: '1.25rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.05)',
              boxShadow: '0 15px 30px rgba(0,0,0,0.5)',
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  fontSize: '1.1rem',
                  color: activeSection === link.id ? 'var(--secondary)' : 'var(--text-secondary)',
                  padding: '4px 0',
                  textAlign: 'left',
                }}
              >
                {link.name}
              </a>
            ))}
            <motion.button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOrderClick();
              }}
              whileTap={{ scale: 0.98 }}
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '0.5rem', border: 'none' }}
            >
              Order Now
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 992px) {
          .desktop-menu {
            display: flex !important;
          }
          #nav-cta {
            display: inline-flex !important;
          }
          .mobile-toggle {
            display: none !important;
          }
        }
      `}</style>
    </motion.nav>
  );
};

export default Navbar;
