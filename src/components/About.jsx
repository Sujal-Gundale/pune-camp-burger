import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, Users, Calendar, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import storefrontAboutImg from '../assets/real_storefront_about.jpg';

const StatCard = ({ label, targetNumber, suffix, icon: Icon, index }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const duration = 2000; // 2 seconds animation
    const steps = 50;
    const stepTime = duration / steps;
    const increment = targetNumber / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= targetNumber) {
        setCount(targetNumber);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isVisible, targetNumber]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
      whileHover={{ y: -8, scale: 1.02, borderColor: 'rgba(255, 81, 0, 0.3)', boxShadow: '0 12px 30px rgba(255, 81, 0, 0.15)' }}
      className="glass"
      style={{
        padding: '28px 24px',
        borderRadius: '20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        flex: 1,
        minWidth: '150px',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        boxShadow: 'var(--shadow-md)',
        transition: 'border-color 0.3s, box-shadow 0.3s',
      }}
    >
      <div
        style={{
          width: '54px',
          height: '54px',
          borderRadius: '50%',
          backgroundColor: 'rgba(255, 81, 0, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--primary)',
          marginBottom: '18px',
          border: '1px solid rgba(255, 81, 0, 0.12)',
        }}
      >
        <Icon size={24} />
      </div>
      <div
        style={{
          fontSize: '2.2rem',
          fontWeight: 850,
          color: 'white',
          fontFamily: 'var(--font-display)',
          marginBottom: '6px',
          letterSpacing: '-0.02em',
        }}
      >
        {count.toLocaleString()}{suffix}
      </div>
      <div
        style={{
          fontSize: '0.8rem',
          color: 'var(--text-secondary)',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          fontWeight: 600,
        }}
      >
        {label}
      </div>
    </motion.div>
  );
};
const AboutImage = () => {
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
        {/* Dark Vignette Overlay to blend image with card background */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle, rgba(0,0,0,0) 50%, rgba(17,17,17,0.85) 100%)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />
        <img
          src={storefrontAboutImg}
          alt="Pune Camp Burger Storefront"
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

const About = () => {
  return (
    <section
      id="about"
      className="section-padding"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background radial glow */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          left: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 183, 0, 0.04) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(60px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '5rem',
          alignItems: 'center',
          maxWidth: '1200px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 1,
          padding: '0 1rem',
        }}
        className="about-grid"
      >
        {/* Left Column: Storefront Outlet Photo */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{
            position: 'relative',
          }}
        >
          <AboutImage />
        </motion.div>

        {/* Right Column: Story & Stats */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2.5rem',
            textAlign: 'left',
          }}
        >
          <div>
            <h2
              style={{
                fontSize: 'clamp(2.25rem, 4.2vw, 3rem)',
                marginBottom: '1.2rem',
                textTransform: 'uppercase',
                letterSpacing: '-0.02em',
              }}
            >
              The Story of <br />
              <span className="text-gradient-orange">Pune Camp Burger</span>
            </h2>
            <div
              style={{
                width: '70px',
                height: '4px',
                backgroundColor: 'var(--primary)',
                borderRadius: '2px',
                marginBottom: '1.5rem',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <p style={{ fontSize: '1.08rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              Born in the heart of Pune Camp, our journey started as a humble local food stand with a simple vision: 
              serving massive, incredibly juicy burgers that everyone could enjoy. Over the decades, Pune Camp Burger 
              became a legendary culinary destination. Students, locals, and travelers alike would line up around the block 
              for a taste of our famous buns.
            </p>
            <p style={{ fontSize: '1.08rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              We've preserved the rustic local authenticity while elevating our craft. Every burger features our signature 
              slow-cooked chicken, buff, or vegetable patties, layered with crisp garden vegetables and our top-secret 
              creamy house mayonnaise. It's not just a meal; it's a nostalgic Pune ritual.
            </p>
          </div>

          {/* Stats Grid */}
          <div
            style={{
              display: 'flex',
              gap: '20px',
              flexWrap: 'wrap',
              width: '100%',
              marginTop: '1rem',
            }}
          >
            <StatCard label="Burgers Served" targetNumber={1000000} suffix="+" icon={ShieldCheck} index={0} />
            <StatCard label="Happy Guests" targetNumber={500000} suffix="+" icon={Users} index={1} />
            <StatCard label="Years Legend" targetNumber={30} suffix="+" icon={Calendar} index={2} />
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .about-grid {
            grid-template-columns: 1fr 1.1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
