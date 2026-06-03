import React, { useState, useEffect, useRef } from 'react';
import { Star, MessageSquare, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    name: 'Rohan Mehta',
    role: 'Pune University Student',
    rating: 5,
    text: "Camp Burger is a complete religion in Pune! The signature chicken burger has the same massive, messy taste that I've loved since junior college. Sizzling patties, giant sizes, and that legendary house mayonnaise is pure gold!",
    date: '2 weeks ago',
  },
  {
    id: 2,
    name: 'Aditi Deshpande',
    role: 'Food Blogger & Critic',
    rating: 5,
    text: "The new premium branding and ordering experience looks incredible! But the taste remains exactly what made them famous—hearty, huge, and dripping with that iconic garlic mayo. Easily the best burger in Pune.",
    date: '1 month ago',
  },
  {
    id: 3,
    name: 'Vikram Malhotra',
    role: 'IT Professional',
    rating: 5,
    text: "Whenever I visit Pulgate, Camp Burger is a mandatory stop. Incredible value for money, giant portions, and now being able to order and pre-format on WhatsApp makes pickup super smooth. Highly recommended!",
    date: '3 days ago',
  },
  {
    id: 4,
    name: 'Neha Kulkarni',
    role: 'Local Camp Resident',
    rating: 5,
    text: "Camp Burger has been a family favorite for decades. From my college days to ordering for my kids today, the quality has remained legendary. The Crispy Veg Delight is an absolute masterpiece!",
    date: '3 weeks ago',
  },
  {
    id: 5,
    name: 'Sameer Joshi',
    role: 'Food Vlogger',
    rating: 5,
    text: "That Loaded Monster Burger is absolute delicious madness! Triple patties, crispy onion rings, and hot cheddar cheese sauce spilling out. Bring a massive appetite when you visit this Pune landmark!",
    date: '2 months ago',
  },
];

const Reviews = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const autoPlayRef = useRef();

  const nextSlide = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  useEffect(() => {
    autoPlayRef.current = nextSlide;
  });

  useEffect(() => {
    const play = () => {
      autoPlayRef.current();
    };
    
    // Auto scroll every 4.5 seconds
    const interval = setInterval(play, 4500);
    return () => clearInterval(interval);
  }, []);

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0
    })
  };

  return (
    <section
      id="reviews"
      className="section-padding"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background radial glows */}
      <div
        className="glow-pulse"
        style={{
          position: 'absolute',
          top: '-10%',
          right: '10%',
          width: '450px',
          height: '450px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 183, 0, 0.04) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(60px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-10%',
          left: '10%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 81, 0, 0.04) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(50px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1, padding: '0 1rem' }}>
        
        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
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
            <MessageSquare size={14} /> Reviews
          </div>
          <h2 style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3rem)', textTransform: 'uppercase', marginBottom: '14px', letterSpacing: '-0.02em' }}>
            What Our <span className="text-gradient-orange">Guests Say</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '580px', margin: '0 auto', fontSize: '1.05rem', lineHeight: 1.65 }}>
            Don't just take our word for it—read reviews from real foodies who make 
            Camp Burger their top culinary spot in Pune.
          </p>
        </motion.div>

        {/* Carousel Window */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            overflow: 'hidden',
            minHeight: '340px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              style={{
                width: '100%',
                padding: '10px',
                boxSizing: 'border-box',
              }}
            >
              {/* Review Card */}
              <div
                className="glass"
                style={{
                  padding: '44px 38px',
                  borderRadius: '24px',
                  position: 'relative',
                  textAlign: 'left',
                  maxWidth: '820px',
                  margin: '0 auto',
                  boxShadow: 'var(--glass-glow)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                }}
              >
                {/* Quote decoration */}
                <Quote
                  size={70}
                  style={{
                    position: 'absolute',
                    top: '24px',
                    right: '36px',
                    color: 'rgba(255, 81, 0, 0.04)',
                    pointerEvents: 'none',
                  }}
                />

                {/* Rating stars */}
                <div style={{ display: 'flex', gap: '4px', marginBottom: '18px', color: 'var(--secondary)' }}>
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} size={18} fill="var(--secondary)" stroke="var(--secondary)" />
                  ))}
                </div>

                {/* Feedback text */}
                <p
                  style={{
                    fontSize: 'clamp(1rem, 1.15vw, 1.25rem)',
                    color: 'white',
                    lineHeight: 1.65,
                    fontStyle: 'italic',
                    marginBottom: '28px',
                    fontWeight: 400,
                  }}
                >
                  "{testimonials[activeIndex].text}"
                </p>

                {/* Customer author profile */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                    paddingTop: '22px',
                  }}
                >
                  <div>
                    <h4
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.2rem',
                        fontWeight: 700,
                        color: 'white',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {testimonials[activeIndex].name}
                    </h4>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{testimonials[activeIndex].role}</span>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{testimonials[activeIndex].date}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Arrows with Tap Animations */}
        <motion.button
          onClick={prevSlide}
          whileHover={{ scale: 1.08, backgroundColor: 'rgba(255, 81, 0, 0.15)', borderColor: 'var(--primary)' }}
          whileTap={{ scale: 0.92 }}
          aria-label="Previous Review"
          style={{
            position: 'absolute',
            left: '-15px',
            top: '60%',
            transform: 'translateY(-50%)',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: 'white',
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 10,
            transition: 'border-color 0.2s, background-color 0.2s',
          }}
          className="review-nav-btn"
        >
          <ChevronLeft size={22} />
        </motion.button>

        <motion.button
          onClick={nextSlide}
          whileHover={{ scale: 1.08, backgroundColor: 'rgba(255, 81, 0, 0.15)', borderColor: 'var(--primary)' }}
          whileTap={{ scale: 0.92 }}
          aria-label="Next Review"
          style={{
            position: 'absolute',
            right: '-15px',
            top: '60%',
            transform: 'translateY(-50%)',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: 'white',
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 10,
            transition: 'border-color 0.2s, background-color 0.2s',
          }}
          className="review-nav-btn"
        >
          <ChevronRight size={22} />
        </motion.button>

        {/* Carousel Dots Indicator */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '8px',
            marginTop: '2rem',
          }}
        >
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => {
                setDirection(index > activeIndex ? 1 : -1);
                setActiveIndex(index);
              }}
              whileTap={{ scale: 0.8 }}
              aria-label={`Go to slide ${index + 1}`}
              style={{
                width: activeIndex === index ? '26px' : '8px',
                height: '8px',
                borderRadius: '4px',
                backgroundColor: activeIndex === index ? 'var(--primary)' : 'rgba(255, 255, 255, 0.2)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .review-nav-btn {
            display: flex !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Reviews;
