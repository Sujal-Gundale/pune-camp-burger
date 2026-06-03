import React, { useState, useEffect } from 'react';
import { Flame, Star, Sliders, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import burgerHeroImg from '../assets/burger_hero.png';

const Hero = ({ onOrderClick, onExploreClick }) => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [explodeFactor, setExplodeFactor] = useState(0.2);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const y = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      setCoords({ x, y });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const tiltX = coords.y * 12;
  const tiltY = -coords.x * 12;

  const burgerLayers = [
    { name: 'Top Bun', height: 26, top: 0, imgHeightScale: 384, imgTopOffset: 0, depth: 3 },
    { name: 'Fresh Lettuce', height: 16, top: 24, imgHeightScale: 625, imgTopOffset: -150, depth: 2 },
    { name: 'Sliced Tomato', height: 16, top: 38, imgHeightScale: 625, imgTopOffset: -237.5, depth: 1 },
    { name: 'Melting Cheddar', height: 16, top: 50, imgHeightScale: 625, imgTopOffset: -312.5, depth: -1 },
    { name: 'Juicy Chicken Patty', height: 18, top: 62, imgHeightScale: 555, imgTopOffset: -344, depth: -2 },
    { name: 'Toasted Bottom Bun', height: 24, top: 76, imgHeightScale: 416, imgTopOffset: -316, depth: -3 },
  ];

  const dynamicExplode = Math.min(1.5, Math.max(0, explodeFactor + scrollY * 0.0018));

  // Framer Motion staggered parent variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } }
  };

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100vw',
        background: 'radial-gradient(circle at 65% 35%, rgba(255, 81, 0, 0.12) 0%, rgba(7, 7, 8, 1) 75%)',
        display: 'flex',
        alignItems: 'center',
        padding: '120px 8% 80px 8%',
        overflow: 'hidden',
      }}
    >
      {/* Background glow overlay */}
      <div
        className="glow-pulse"
        style={{
          position: 'absolute',
          top: '25%',
          right: '20%',
          width: '550px',
          height: '550px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 81, 0, 0.14) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(70px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          bottom: '5%',
          left: '5%',
          width: '450px',
          height: '450px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 183, 0, 0.06) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(60px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3.5rem', alignItems: 'center', width: '100%', zIndex: 1 }}>
        
        {/* Left Column: Staggered Content */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', textAlign: 'left' }}
        >
          {/* Flame badge */}
          <motion.div
            variants={itemVariants}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              backgroundColor: 'rgba(255, 81, 0, 0.08)',
              border: '1px solid rgba(255, 81, 0, 0.2)',
              padding: '8px 18px',
              borderRadius: '50px',
              alignSelf: 'flex-start',
              color: 'var(--secondary)',
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              boxShadow: '0 0 20px rgba(255, 81, 0, 0.08)',
            }}
          >
            <Flame size={16} fill="var(--secondary)" style={{ animation: 'pulse 1.5s infinite alternate' }} />
            Pune's Legendary Gastronomy Landmark
          </motion.div>

          {/* Core Title */}
          <motion.h1
            variants={itemVariants}
            style={{
              fontSize: 'clamp(2.75rem, 5.8vw, 4.75rem)',
              lineHeight: 1.02,
              fontWeight: 900,
              textTransform: 'uppercase',
              letterSpacing: '-0.03em',
            }}
          >
            Pune's Ultimate <br />
            <span className="text-gradient-orange" style={{ textShadow: '0 0 50px rgba(255, 81, 0, 0.25)' }}>
              Burger Experience
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            style={{
              fontSize: 'clamp(1rem, 1.3vw, 1.25rem)',
              color: 'var(--text-secondary)',
              maxWidth: '560px',
              fontWeight: 400,
              lineHeight: 1.7,
            }}
          >
            Bigger portions, richer house mayo, and premium grilled ingredients. Experience the iconic local Camp Burger flavor, elevated into an award-winning fine culinary art.
          </motion.p>

          {/* Action CTAs */}
          <motion.div variants={itemVariants} style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
            <motion.button 
              onClick={onOrderClick} 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn btn-primary" 
              style={{ padding: '1.1rem 2.75rem', fontSize: '1rem', border: 'none' }}
            >
              Order Online
            </motion.button>
            <motion.button 
              onClick={onExploreClick} 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn btn-secondary" 
              style={{ padding: '1.1rem 2.75rem', fontSize: '1rem' }}
            >
              Explore Menu
            </motion.button>
          </motion.div>

          {/* Stats Bar */}
          <motion.div 
            variants={itemVariants}
            style={{ display: 'flex', gap: '2.5rem', marginTop: '2.5rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem', maxWidth: '400px' }}
          >
            <div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'white', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>1M+</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '4px' }}>Burgers Grilled</div>
            </div>
            <div style={{ borderLeft: '1px solid rgba(255,255,255,0.08)', paddingLeft: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '2rem', fontWeight: 800, color: 'white', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
                4.8 <Star size={18} fill="var(--secondary)" stroke="var(--secondary)" />
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '4px' }}>Google Rating</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Interactive 3D Deconstructed Burger Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            height: '100%',
            minHeight: '520px',
            perspective: '1200px',
          }}
        >
          {/* Main 3D Container Box */}
          <div
            className="hero-burger-box"
            style={{
              position: 'relative',
              width: windowWidth < 576 ? '290px' : '100%',
              maxWidth: '430px',
              height: windowWidth < 576 ? '290px' : '430px',
              transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(${-scrollY * 0.12}px)`,
              transition: 'transform 0.15s ease-out',
              transformStyle: 'preserve-3d',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Soft backdrop radial shadow */}
            <div
              style={{
                position: 'absolute',
                width: '340px',
                height: '340px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255, 81, 0, 0.35) 0%, rgba(255, 183, 0, 0.08) 60%, rgba(0,0,0,0) 100%)',
                filter: 'blur(25px)',
                zIndex: -1,
                transform: 'translateZ(-80px)',
                opacity: 0.8,
              }}
            />

            {/* Stacked Proportional 3D Clipped Layers */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                transformStyle: 'preserve-3d',
              }}
            >
              {burgerLayers.map((layer, index) => {
                const indexOffset = index - 2.5; 
                const isMobile = windowWidth < 576;
                const translationY = indexOffset * dynamicExplode * (isMobile ? 38 : 60);
                const translationX = coords.x * indexOffset * (isMobile ? 6 : 10);
                
                return (
                  <div
                    key={index}
                    style={{
                      position: 'absolute',
                      left: 0,
                      width: '100%',
                      height: `${layer.height}%`,
                      top: `${layer.top}%`,
                      overflow: 'visible',
                      transformStyle: 'preserve-3d',
                      transform: `translateY(${translationY}px) translateX(${translationX}px) translateZ(${layer.depth * 15}px)`,
                      transition: 'transform 0.2s cubic-bezier(0.25, 0.8, 0.25, 1)',
                    }}
                  >
                    <div
                      style={{
                        position: 'relative',
                        width: '100%',
                        height: '100%',
                        overflow: 'hidden',
                        borderRadius: '8px',
                      }}
                    >
                      <img
                        src={burgerHeroImg}
                        alt={layer.name}
                        style={{
                          position: 'absolute',
                          left: 0,
                          width: '100%',
                          height: `${layer.imgHeightScale}%`,
                          top: `${layer.imgTopOffset}%`,
                          objectFit: 'cover',
                          filter: `drop-shadow(0 15px 30px rgba(0,0,0,0.55)) brightness(${1.05 - (index * 0.02)})`,
                        }}
                      />
                    </div>
                    
                    {dynamicExplode > 0.6 && (
                      <span
                        className="glass"
                        style={{
                          position: 'absolute',
                          right: '-35px',
                          top: '50%',
                          transform: 'translateY(-50%) translateZ(40px)',
                          padding: '2px 8px',
                          borderRadius: '4px',
                          fontSize: '0.65rem',
                          color: 'var(--text-secondary)',
                          fontFamily: 'var(--font-sans)',
                          whiteSpace: 'nowrap',
                          pointerEvents: 'none',
                          border: '1px solid rgba(255,255,255,0.06)',
                          opacity: (dynamicExplode - 0.6) * 1.5,
                          transition: 'opacity 0.3s ease',
                        }}
                      >
                        {layer.name}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Explosion Slider Overlay */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="glass"
            style={{
              marginTop: '3.5rem',
              padding: '12px 24px',
              borderRadius: '50px',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              border: '1px solid rgba(255,255,255,0.08)',
              zIndex: 10,
              boxShadow: 'var(--glass-glow)',
            }}
          >
            <Sliders size={16} style={{ color: 'var(--primary)' }} />
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Deconstruct 3D
            </span>
            <input
              type="range"
              min="0"
              max="1.5"
              step="0.05"
              value={explodeFactor}
              onChange={(e) => setExplodeFactor(parseFloat(e.target.value))}
              style={{
                width: '120px',
                accentColor: 'var(--primary)',
                cursor: 'pointer',
              }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Smooth scroll down clicker */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        onClick={onExploreClick}
        style={{
          position: 'absolute',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          color: 'var(--text-secondary)',
          fontSize: '0.75rem',
          cursor: 'pointer',
          zIndex: 10,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          transition: 'color 0.3s',
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = 'var(--secondary)'}
        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
      >
        <span>Scroll down</span>
        <ChevronDown size={18} style={{ animation: 'bounce 2s infinite' }} />
      </motion.div>

      <style>{`
        @media (min-width: 992px) {
          .hero-grid {
            grid-template-columns: 1.15fr 0.85fr !important;
          }
        }
        @media (max-width: 991px) {
          .hero-grid {
            padding-top: 1rem;
            gap: 1.5rem !important;
          }
          .hero-grid > div:nth-child(2) {
            min-height: 380px !important;
            margin-top: -1rem;
          }
        }
        @media (max-width: 576px) {
          .hero-grid > div:nth-child(2) {
            min-height: 280px !important;
          }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
