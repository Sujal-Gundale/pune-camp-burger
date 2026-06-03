import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = ({ onOrderClick }) => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormState({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section
      id="contact"
      className="section-padding"
      style={{
        backgroundColor: 'var(--bg-primary)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background radial glows */}
      <div
        className="glow-pulse"
        style={{
          position: 'absolute',
          top: '30%',
          right: '5%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 81, 0, 0.04) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(50px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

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
            <MapPin size={14} /> Find Us
          </div>
          <h2 style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3rem)', textTransform: 'uppercase', marginBottom: '14px', letterSpacing: '-0.02em' }}>
            Visit Camp <span className="text-gradient-orange">Burger HQ</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '580px', margin: '0 auto', fontSize: '1.05rem', lineHeight: 1.65 }}>
            Locate our legendary restaurant in Pune Camp or drop us a message 
            for catering requests, feedback, or custom events.
          </p>
        </motion.div>

        {/* Contact Split Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '35px',
            alignItems: 'stretch',
          }}
          className="contact-grid"
        >
          {/* Left Column: Info and Form */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '30px',
            }}
          >
            {/* Info Cards Row */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '20px',
              }}
            >
              {[
                {
                  icon: MapPin,
                  title: 'Address',
                  content: (
                    <>
                      17, Solapur Bazar Road,<br />
                      Near Pulgate Bus Stand, Camp,<br />
                      Pune, Maharashtra 411001
                    </>
                  ),
                },
                {
                  icon: Phone,
                  title: 'Contact',
                  content: (
                    <>
                      Phone: +91 20 2634 3210<br />
                      Mobile: +91 98220 11111<br />
                      Email: hello@campburger.in
                    </>
                  ),
                },
                {
                  icon: Clock,
                  title: 'Hours',
                  content: (
                    <>
                      Mon - Sun: 11:30 AM - 11:00 PM<br />
                      *Open all public holidays.<br />
                      Last order: 10:45 PM
                    </>
                  ),
                },
              ].map((info, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -5, borderColor: 'rgba(255, 81, 0, 0.2)' }}
                  className="glass"
                  style={{
                    padding: '26px 24px',
                    borderRadius: '20px',
                    display: 'flex',
                    gap: '16px',
                    alignItems: 'flex-start',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    boxShadow: 'var(--shadow-md)',
                    transition: 'border-color 0.3s, box-shadow 0.3s',
                  }}
                >
                  <div style={{ color: 'var(--primary)', marginTop: '4px' }}>
                    <info.icon size={22} />
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <h4 style={{ fontFamily: 'var(--font-display)', color: 'white', marginBottom: '8px', fontWeight: 700, fontSize: '1.05rem', letterSpacing: '-0.01em' }}>
                      {info.title}
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      {info.content}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass"
              style={{
                padding: '34px',
                borderRadius: '24px',
                textAlign: 'left',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginBottom: '22px', color: 'white', fontWeight: 750, letterSpacing: '-0.01em' }}>
                Send Us a Message
              </h3>
              
              {isSubmitted ? (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  style={{
                    backgroundColor: 'rgba(74, 222, 128, 0.08)',
                    border: '1px solid rgba(74, 222, 128, 0.25)',
                    padding: '22px',
                    borderRadius: '16px',
                    color: '#4ade80',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                  }}
                >
                  <CheckCircle size={26} />
                  <div>
                    <h4 style={{ fontWeight: 'bold', fontSize: '1.05rem' }}>Thank You!</h4>
                    <p style={{ fontSize: '0.88rem', color: '#86efac', marginTop: '2px' }}>
                      Your message has been received. We will get back to you shortly.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }} className="form-row">
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      required
                      style={{
                        padding: '14px 18px',
                        borderRadius: '10px',
                        border: '1px solid rgba(255,255,255,0.08)',
                        backgroundColor: 'rgba(255,255,255,0.015)',
                        color: 'white',
                        fontSize: '0.92rem',
                        outline: 'none',
                        transition: 'border-color 0.2s',
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                      onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                    />
                    <input
                      type="email"
                      placeholder="Your Email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      required
                      style={{
                        padding: '14px 18px',
                        borderRadius: '10px',
                        border: '1px solid rgba(255,255,255,0.08)',
                        backgroundColor: 'rgba(255,255,255,0.015)',
                        color: 'white',
                        fontSize: '0.92rem',
                        outline: 'none',
                        transition: 'border-color 0.2s',
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                      onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                    />
                  </div>
                  <textarea
                    placeholder="Your Message..."
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    required
                    style={{
                      padding: '14px 18px',
                      borderRadius: '10px',
                      border: '1px solid rgba(255,255,255,0.08)',
                      backgroundColor: 'rgba(255,255,255,0.015)',
                      color: 'white',
                      fontSize: '0.92rem',
                      outline: 'none',
                      resize: 'none',
                      transition: 'border-color 0.2s',
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn btn-primary"
                    style={{
                      padding: '11px 28px',
                      borderRadius: '10px',
                      alignSelf: 'flex-start',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '0.92rem',
                      border: 'none',
                    }}
                  >
                    Send Message <Send size={16} />
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>

          {/* Right Column: Stylized Map Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass"
            style={{
              borderRadius: '24px',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.05)',
              display: 'flex',
              flexDirection: 'column',
              minHeight: '420px',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <iframe
              title="Camp Burger location map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.473523455986!2d73.8799480112443!3d18.507490069512392!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c1ee4cd3eb47%3A0xe54e3d368e7343e0!2sBurger!5e0!3m2!1sen!2sin!4v1717315183490!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{
                border: 0,
                flex: 1,
                filter: 'grayscale(1) invert(0.92) contrast(1.1) brightness(0.85) hue-rotate(15deg)',
                minHeight: '320px',
              }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            
            {/* Map footer */}
            <div
              style={{
                padding: '22px 28px',
                borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                backgroundColor: 'rgba(10, 10, 12, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '14px',
              }}
            >
              <div style={{ textAlign: 'left' }}>
                <div style={{ color: 'white', fontWeight: 700, fontSize: '1rem', letterSpacing: '-0.01em' }}>Want to skip the queue?</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginTop: '2px' }}>Assemble your cart and order directly.</div>
              </div>
              <motion.button
                onClick={onOrderClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-accent"
                style={{
                  padding: '0.65rem 1.4rem',
                  fontSize: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  border: 'none',
                }}
              >
                <MessageSquare size={16} fill="black" /> Order Now
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .contact-grid {
            grid-template-columns: 1.1fr 0.9fr !important;
          }
        }
        @media (max-width: 480px) {
          .form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
