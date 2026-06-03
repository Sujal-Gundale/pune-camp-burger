import React, { useState } from 'react';
import { Camera, MapPin, Users, Flame } from 'lucide-react';
import { motion } from 'framer-motion';
import storefrontCrowdImg from '../assets/real_storefront_crowd.jpg';

const LandmarkImage = () => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - card.left - card.width / 2;
    const y = e.clientY - card.top - card.height / 2;
    
    setRotate({
      x: -(y / (card.height / 2)) * 4,
      y: (x / (card.width / 2)) * 4
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      style={{
        position: 'relative',
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transformStyle: 'preserve-3d',
        transition: 'transform 0.15s ease-out',
        width: '100%',
        cursor: 'pointer',
      }}
    >
      {/* Outline decoration */}
      <div
        style={{
          position: 'absolute',
          top: '-20px',
          left: '-20px',
          right: '20px',
          bottom: '20px',
          border: '2px solid var(--secondary)',
          borderRadius: '24px',
          opacity: 0.15,
          zIndex: -1,
          transform: isHovered ? 'translateZ(-10px) scale(1.02)' : 'translateZ(0px) scale(1)',
          transition: 'transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
        }}
      />

      {/* Photo frame (moves back) */}
      <div
        style={{
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: isHovered ? '0 30px 60px rgba(0,0,0,0.7), 0 0 25px rgba(255, 107, 0, 0.12)' : 'var(--shadow-lg)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          width: '100%',
          height: '100%',
          transform: isHovered ? 'translateZ(-15px) scale(0.98)' : 'translateZ(0px) scale(1)',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1), box-shadow 0.4s, border-color 0.4s',
          borderColor: isHovered ? 'rgba(255, 107, 0, 0.22)' : 'rgba(255, 255, 255, 0.05)',
          position: 'relative',
        }}
      >
        {/* Dark Vignette Overlay to blend image with background */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle, rgba(0,0,0,0) 50%, rgba(8,8,8,0.85) 100%)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />
        <img
          src={storefrontCrowdImg}
          alt="Pune Camp Burger Outlet Queue"
          style={{
            width: '100%',
            height: '420px',
            objectFit: 'cover',
            transform: isHovered ? 'translateZ(25px) scale(1.12)' : 'translateZ(0px) scale(1)',
            transition: 'transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
          }}
        />
      </div>
    </div>
  );
};

const PuneCampLandmark = () => {
  return (
    <section
      id="landmark"
      className="section-padding"
      style={{
        backgroundColor: 'var(--bg-primary)',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)',
      }}
    >
      {/* Background radial glow */}
      <div
        className="glow-pulse"
        style={{
          position: 'absolute',
          top: '20%',
          right: '5%',
          width: '450px',
          height: '450px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 107, 0, 0.03) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(60px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1, padding: '0 1rem' }}>
        
        {/* Grid split */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '5rem',
            alignItems: 'center',
          }}
          className="landmark-grid"
        >
          {/* Left Column: Story and details */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '2.2rem',
              textAlign: 'left',
            }}
          >
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: 'var(--primary)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  marginBottom: '10px',
                }}
              >
                <MapPin size={14} /> Local Landmark
              </div>
              <h2
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3rem)',
                  textTransform: 'uppercase',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.08,
                  marginBottom: '1.2rem',
                }}
              >
                Pune's Historic <br />
                <span className="text-gradient-orange">Camp Institution</span>
              </h2>
              <div
                style={{
                  width: '70px',
                  height: '4px',
                  backgroundColor: 'var(--primary)',
                  borderRadius: '2px',
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <p style={{ fontSize: '1.08rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                Famed locally across generations simply as **"Burger"** or **"Burger King"** (unaffiliated with the international chain), our original brick building in Solapur Bazar, Pulgate stands as a legendary food landmark.
              </p>
              <p style={{ fontSize: '1.08rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                The bustling crowd of students, families, and travelers lining up outside our shutters is a daily ritual. We preserve the raw, nostalgic energy of historic Pune Camp, serving mouth-watering portions with honest, local hospitality.
              </p>
            </div>

            {/* Micro Details Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '20px',
              }}
            >
              <div
                className="glass"
                style={{
                  padding: '22px',
                  borderRadius: '16px',
                  border: '1px solid rgba(255, 255, 255, 0.04)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '14px',
                }}
              >
                <div style={{ color: 'var(--secondary)' }}>
                  <Users size={20} />
                </div>
                <div>
                  <h4 style={{ color: 'white', fontWeight: 700, fontSize: '0.95rem', marginBottom: '4px' }}>The Daily Rush</h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    Hundreds of food lovers lining up daily, keeping the local Camp spirit alive.
                  </p>
                </div>
              </div>

              <div
                className="glass"
                style={{
                  padding: '22px',
                  borderRadius: '16px',
                  border: '1px solid rgba(255, 255, 255, 0.04)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '14px',
                }}
              >
                <div style={{ color: 'var(--primary)' }}>
                  <Flame size={20} />
                </div>
                <div>
                  <h4 style={{ color: 'white', fontWeight: 700, fontSize: '0.95rem', marginBottom: '4px' }}>Camp Nostalgia</h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    Generous sizes and secret house mayonnaise that have defined Pune tastes for over 30 years.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Original queue photograph */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{
              position: 'relative',
            }}
          >
            <LandmarkImage />
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .landmark-grid {
            grid-template-columns: 1.05fr 0.95fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default PuneCampLandmark;
