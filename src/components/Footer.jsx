import React, { useState } from 'react';
import { Send, Check } from 'lucide-react';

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

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 4000);
  };

  const handleLinkClick = (e, id) => {
    e.preventDefault();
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

  const socialLinks = [
    {
      name: 'Instagram',
      href: 'https://instagram.com/campburger',
      svg: (
        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      )
    },
    {
      name: 'Facebook',
      href: 'https://facebook.com/campburger',
      svg: (
        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
        </svg>
      )
    },
    {
      name: 'Twitter',
      href: 'https://twitter.com/campburger',
      svg: (
        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
        </svg>
      )
    }
  ];

  return (
    <footer
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-color)',
        padding: '5rem 2rem 2rem 2rem',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
          textAlign: 'left',
          marginBottom: '4rem',
        }}
      >
        {/* Brand Info Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: 900,
              fontSize: '1.5rem',
              fontFamily: 'var(--font-display)',
              color: '#fff',
              textTransform: 'uppercase',
              letterSpacing: '-0.03em',
            }}
          >
             <span style={{ display: 'flex', alignItems: 'center' }}>
               <MiniBurgerIcon size={24} style={{ filter: 'drop-shadow(0 0 6px rgba(255, 107, 0, 0.35))' }} />
             </span>
            CAMP <span style={{ color: 'var(--secondary)' }}>BURGER</span>
          </a>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Serving Pune's legendary, massive local burgers since 1996. Taste the authentic 
            Pulgate heritage crafted with premium modern standards.
          </p>
          {/* Social Links */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
            {socialLinks.map((social, i) => (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit our ${social.name}`}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--primary)';
                  e.currentTarget.style.backgroundColor = 'rgba(255, 81, 0, 0.1)';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                  e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.03)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {social.svg}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h4 style={{ fontFamily: 'var(--font-display)', color: 'white', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Quick Links
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { name: 'Home', id: 'home' },
              { name: 'About Story', id: 'about' },
              { name: 'Menu', id: 'menu' },
              { name: 'Why Choose Us', id: 'why-us' },
              { name: 'Gallery Showcase', id: 'gallery' },
              { name: 'Testimonials', id: 'reviews' },
              { name: 'Contact Info', id: 'contact' },
            ].map((link, i) => (
              <li key={i}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--secondary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Signup Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h4 style={{ fontFamily: 'var(--font-display)', color: 'white', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Newsletter
          </h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Subscribe to receive sweet discount vouchers, festival specials, and new burger launch details.
          </p>

          <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '8px', position: 'relative' }}>
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                flex: 1,
                padding: '12px 48px 12px 16px',
                borderRadius: '30px',
                border: '1px solid rgba(255,255,255,0.08)',
                backgroundColor: 'rgba(255,255,255,0.02)',
                color: 'white',
                fontSize: '0.9rem',
                outline: 'none',
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
            />
            <button
              type="submit"
              aria-label="Subscribe"
              style={{
                position: 'absolute',
                right: '4px',
                top: '4px',
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: subscribed ? '#4ade80' : 'var(--primary)',
                border: 'none',
                color: subscribed ? '#000' : 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              {subscribed ? <Check size={16} strokeWidth={3} /> : <Send size={16} />}
            </button>
          </form>
          {subscribed && (
            <span style={{ fontSize: '0.8rem', color: '#4ade80', marginTop: '-8px' }}>
              Subscribed successfully! Thank you.
            </span>
          )}
        </div>
      </div>

      {/* Copyright area */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          © {new Date().getFullYear()} Pune Camp Burger. All Rights Reserved.
        </span>
        <div style={{ display: 'flex', gap: '20px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          <a href="#privacy" style={{ transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--secondary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>Privacy Policy</a>
          <a href="#terms" style={{ transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--secondary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>Terms of Use</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
