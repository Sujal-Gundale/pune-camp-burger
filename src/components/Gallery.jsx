import React, { useState } from 'react';
import { X, ZoomIn, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import storefrontSideImg from '../assets/real_storefront_side.jpg';
import burgerCutImg from '../assets/real_burger_cut.jpg';
import friesImg from '../assets/real_fries.jpg';
import storefrontCrowdImg from '../assets/real_storefront_crowd.jpg';
import burgerBiteImg from '../assets/real_burger_bite.jpg';

const galleryItems = [
  {
    id: 1,
    src: storefrontSideImg,
    title: 'The Landmark Building',
    category: 'Historic Outlet',
    sizeClass: 'span-col-2 span-row-2',
  },
  {
    id: 2,
    src: burgerCutImg,
    title: 'Legendary Chicken Mayo Stack',
    category: 'Local Favorites',
    sizeClass: 'span-row-2',
  },
  {
    id: 3,
    src: friesImg,
    title: 'Crispy Masala Fries Platter',
    category: 'Sides & Crisps',
    sizeClass: '',
  },
  {
    id: 4,
    src: storefrontCrowdImg,
    title: 'The Legendary Pulgate Queue',
    category: 'Local Vibe',
    sizeClass: 'span-row-2',
  },
  {
    id: 5,
    src: burgerBiteImg,
    title: 'Bite of Authentic Flavors',
    category: 'Food Photography',
    sizeClass: '',
  },
];

const GalleryItem = ({ item, onClick }) => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - card.left - card.width / 2;
    const y = e.clientY - card.top - card.height / 2;
    
    setRotate({
      x: -(y / (card.height / 2)) * 6,
      y: (x / (card.width / 2)) * 6
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, scale: 0.95, y: 30 },
        show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
      }}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      whileHover={{ 
        y: -10, 
        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.65), 0 0 25px rgba(255, 107, 0, 0.12)',
        borderColor: 'rgba(255, 107, 0, 0.22)'
      }}
      className={`gallery-item ${item.sizeClass} glass`}
      style={{
        position: 'relative',
        borderRadius: '24px',
        overflow: 'hidden',
        cursor: 'pointer',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        display: 'flex',
        height: '100%',
        minHeight: '230px',
        boxShadow: 'var(--shadow-md)',
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transformStyle: 'preserve-3d',
        transition: 'border-color 0.3s, box-shadow 0.3s, transform 0.15s ease-out',
      }}
    >
      {/* 3D Push-pull image frame (moves back) */}
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: isHovered ? 'translateZ(-15px) scale(0.98)' : 'translateZ(0px) scale(1)',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
          overflow: 'hidden',
          borderRadius: '24px',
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
            background: 'radial-gradient(circle, rgba(0,0,0,0) 50%, rgba(8,8,8,0.85) 100%)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />
        <img
          src={item.src}
          alt={item.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: isHovered ? 'translateZ(25px) scale(1.15)' : 'translateZ(0px) scale(1)',
            transition: 'transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
          }}
        />
      </div>

      {/* Hover overlay details */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(to top, rgba(8, 8, 8, 0.95) 0%, rgba(8, 8, 8, 0.35) 60%, rgba(8, 8, 8, 0) 100%)',
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.4s ease',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: '28px',
          pointerEvents: 'none',
          transform: isHovered ? 'translateZ(10px)' : 'translateZ(0px)',
          transitionDelay: '0.02s',
        }}
        className="gallery-overlay"
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            alignSelf: 'center',
            marginBottom: 'auto',
            marginTop: 'auto',
            width: '54px',
            height: '54px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 81, 0, 0.85)',
            color: 'white',
            transform: isHovered ? 'scale(1) translateZ(15px)' : 'scale(0.8) translateZ(0px)',
            transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            boxShadow: '0 0 20px rgba(255, 81, 0, 0.4)',
          }}
          className="gallery-zoom-icon"
        >
          <ZoomIn size={20} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', textAlign: 'left', transform: 'translateZ(12px)' }}>
          <span style={{ color: 'var(--secondary)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            {item.category}
          </span>
          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, color: 'white', letterSpacing: '-0.01em' }}>
            {item.title}
          </h4>
        </div>
      </div>
    </motion.div>
  );
};

const Gallery = () => {
  const [activeImage, setActiveImage] = useState(null);

  return (
    <section
      id="gallery"
      className="section-padding"
      style={{
        backgroundColor: 'var(--bg-primary)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1, padding: '0 1rem' }}>
        
        {/* Title Section */}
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
              color: 'var(--primary)',
              fontSize: '0.85rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              marginBottom: '10px',
            }}
          >
            <Camera size={14} /> Visual Showcase
          </div>
          <h2 style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3rem)', textTransform: 'uppercase', marginBottom: '14px', letterSpacing: '-0.02em' }}>
            Our Gallery of <span className="text-gradient-orange">Real Flavors & Vibe</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '580px', margin: '0 auto', fontSize: '1.05rem', lineHeight: 1.65 }}>
            An authentic preview of our historic Pulgate outlet, legendary cabbage-stuffed 
            burgers, crispy sides, and local crowds in Pune.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.08
              }
            }
          }}
          className="gallery-grid"
        >
          {galleryItems.map((item) => (
            <GalleryItem
              key={item.id}
              item={item}
              onClick={() => setActiveImage(item)}
            />
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal with AnimatePresence */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.96)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              zIndex: 2000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
            }}
          >
            {/* Close trigger */}
            <motion.button
              whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 81, 0, 0.2)' }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setActiveImage(null)}
              style={{
                position: 'absolute',
                top: '24px',
                right: '24px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: 'none',
                color: 'white',
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              <X size={20} />
            </motion.button>

            {/* Modal Container */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              style={{
                maxWidth: '850px',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
              }}
            >
              <div
                style={{
                  borderRadius: '24px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.08)',
                  boxShadow: '0 30px 60px rgba(0,0,0,0.85)',
                }}
              >
                <img
                  src={activeImage.src}
                  alt={activeImage.title}
                  style={{ width: '100%', maxHeight: '72vh', objectFit: 'contain', display: 'block', margin: '0 auto' }}
                />
              </div>
              <div style={{ textAlign: 'left', padding: '0 10px' }}>
                <span style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {activeImage.category}
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', marginTop: '6px', color: 'white', fontWeight: 800, letterSpacing: '-0.02em' }}>
                  {activeImage.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid specific CSS style injection */}
      <style>{`
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 24px;
        }
        @media (min-width: 576px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 992px) {
          .gallery-grid {
            grid-template-columns: repeat(3, 1fr);
            grid-auto-rows: 245px;
          }
          .span-col-2 {
            grid-column: span 2;
          }
          .span-row-2 {
            grid-row: span 2;
          }
        }
        .gallery-item:hover .gallery-overlay {
          opacity: 1 !important;
        }
        .gallery-item:hover .gallery-zoom-icon {
          transform: scale(1) !important;
        }
      `}</style>
    </section>
  );
};

export default Gallery;
