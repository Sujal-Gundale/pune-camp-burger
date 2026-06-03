import React from 'react';
import { Leaf, Award, Zap, Tag, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

const FeatureCard = ({ icon: Icon, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
      whileHover={{ 
        y: -10, 
        borderColor: 'rgba(255, 81, 0, 0.25)', 
        boxShadow: '0 20px 40px rgba(255, 81, 0, 0.12), 0 5px 15px rgba(0,0,0,0.4)' 
      }}
      className="glass"
      style={{
        padding: '44px 34px',
        borderRadius: '24px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        textAlign: 'left',
        gap: '22px',
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        boxShadow: 'var(--shadow-md)',
        transition: 'border-color 0.3s, box-shadow 0.3s',
      }}
    >
      {/* Subtle radial inner glow */}
      <div
        style={{
          position: 'absolute',
          top: '-20px',
          right: '-20px',
          width: '90px',
          height: '90px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 81, 0, 0.08) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(12px)',
          zIndex: 0,
        }}
      />

      {/* Icon Frame */}
      <div
        style={{
          width: '64px',
          height: '64px',
          borderRadius: '18px',
          backgroundColor: 'rgba(255, 81, 0, 0.08)',
          border: '1px solid rgba(255, 81, 0, 0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--primary)',
          zIndex: 1,
          boxShadow: 'inset 0 0 15px rgba(255, 81, 0, 0.15)',
        }}
      >
        <Icon size={30} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', zIndex: 1 }}>
        <h3
          style={{
            fontSize: '1.45rem',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            color: 'white',
            letterSpacing: '-0.01em',
          }}
        >
          {title}
        </h3>
        <p style={{ fontSize: '0.98rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
          {description}
        </p>
      </div>
    </motion.div>
  );
};

const WhyChooseUs = () => {
  const features = [
    {
      icon: Leaf,
      title: 'Fresh Ingredients',
      description: 'Hand-picked local vegetables, daily-baked gourmet artisan buns, and farm-fresh meat selected under strict quality controls.',
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Crafted by culinary experts with decades of grilling experience. No artificial additives, just pure legendary taste.',
    },
    {
      icon: Zap,
      title: 'Lightning Service',
      description: 'Fresh, sizzling-hot burgers served to your table or delivered to your doorstep within minutes of ordering.',
    },
    {
      icon: Tag,
      title: 'Affordable Pricing',
      description: 'Huge, satisfying portions of signature burgers offered at student-friendly local prices. True value in every bite.',
    },
  ];

  return (
    <section
      id="why-us"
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
        className="glow-pulse"
        style={{
          position: 'absolute',
          top: '30%',
          left: '5%',
          width: '550px',
          height: '550px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 81, 0, 0.04) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(70px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1, padding: '0 1rem' }}>
        
        {/* Header Title Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4.5rem' }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: 'var(--secondary)',
              fontSize: '0.85rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              marginBottom: '10px',
            }}
          >
            <Flame size={14} fill="var(--secondary)" /> Why Choose Camp Burger
          </div>
          <h2 style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3rem)', textTransform: 'uppercase', marginBottom: '14px', letterSpacing: '-0.02em' }}>
            We Elevate the <span className="text-gradient-orange">Burger Craft</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '580px', margin: '0 auto', fontSize: '1.05rem', lineHeight: 1.65 }}>
            We combine Pune's local history with international kitchen hygiene standards, 
            delivering an unmatched burger experience.
          </p>
        </motion.div>

        {/* Features Card Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '35px',
          }}
        >
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
