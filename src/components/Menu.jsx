import React, { useState } from 'react';
import { ShoppingCart, Flame, Star, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import chickenBurgerImg from '../assets/premium_chicken_burger.png';
import cheeseburgerImg from '../assets/premium_cheeseburger.png';
import bbqBurgerImg from '../assets/premium_bbq_burger.png';
import veggieBurgerImg from '../assets/burger_veggie.png';
import friesImg from '../assets/real_fries.jpg';

const menuItems = [
  {
    id: 'camp-signature',
    name: 'Signature Chicken Burger',
    category: 'chicken',
    price: 160,
    image: chickenBurgerImg,
    description: 'The legendary Pulgate Camp classic. Massive size, double crispy fried chicken patties, loaded with shredded cabbage and our secret recipe house mayo.',
    isPopular: true,
    tag: 'Pulgate Original'
  },
  {
    id: 'double-cheese',
    name: 'Double Cheese Special',
    category: 'gourmet',
    price: 190,
    image: cheeseburgerImg,
    description: 'Double flame-grilled patties, double melted cheddar cheese, pickles, and our signature mustard burger sauce on toasted brioche.',
    isPopular: true,
    tag: 'Cheesy Legend'
  },
  {
    id: 'smoky-bbq',
    name: 'Spicy BBQ Buff Burger',
    category: 'buff',
    price: 210,
    image: bbqBurgerImg,
    description: 'Flame-grilled premium local buff patty glazed in sweet smoky BBQ sauce, caramelized onions, crispy lettuce, and melted cheddar.',
    isPopular: false,
    tag: 'Local Favorite'
  },
  {
    id: 'crispy-veg',
    name: 'Crispy Veg Delight',
    category: 'veggie',
    price: 140,
    image: veggieBurgerImg,
    description: 'Crispy garden veggie patty packed with corn and peas, loaded with fresh avocados, sliced cucumber, alfalfa sprouts, and green herb spread.',
    isPopular: false,
    tag: 'Veg Classic'
  },
  {
    id: 'masala-fries',
    name: 'Legendary Masala Fries',
    category: 'gourmet',
    price: 100,
    image: friesImg,
    description: 'Thick-cut golden potato fries tossed in a secret blend of spicy local camp masala spices. Crispy, spicy, and served piping hot.',
    isPopular: true,
    tag: 'Iconic Side'
  }
];

const BurgerCard = ({ item, onAddToCart, index }) => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isAdding, setIsAdding] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - card.left - card.width / 2;
    const y = e.clientY - card.top - card.height / 2;
    
    setRotate({
      x: -(y / (card.height / 2)) * 5,
      y: (x / (card.width / 2)) * 5
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const handleAdd = (e) => {
    e.stopPropagation();
    setIsAdding(true);
    onAddToCart(item);
    setTimeout(() => setIsAdding(false), 1200);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      whileHover={{ 
        y: -10, 
        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.65), 0 0 25px rgba(255, 107, 0, 0.12)',
        borderColor: 'rgba(255, 107, 0, 0.22)'
      }}
      className="glass"
      style={{
        borderRadius: '24px',
        padding: '26px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        position: 'relative',
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transformStyle: 'preserve-3d',
        border: '1px solid rgba(255, 255, 255, 0.045)',
        backgroundColor: '#111111',
        boxShadow: 'var(--shadow-md)',
        height: '100%',
        justifyContent: 'space-between',
        cursor: 'pointer',
        transition: 'border-color 0.3s, box-shadow 0.3s, transform 0.15s ease-out',
      }}
    >
      {/* Top badges */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 2, transform: 'translateZ(10px)' }}>
        <span
          style={{
            backgroundColor: item.isPopular ? 'rgba(255, 107, 0, 0.08)' : 'rgba(255, 255, 255, 0.04)',
            border: item.isPopular ? '1px solid rgba(255, 107, 0, 0.2)' : '1px solid rgba(255, 255, 255, 0.08)',
            color: item.isPopular ? 'var(--primary)' : 'var(--text-secondary)',
            padding: '5px 12px',
            borderRadius: '20px',
            fontSize: '0.72rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
          }}
        >
          {item.tag}
        </span>
        {item.isPopular && (
          <span style={{ color: 'var(--secondary)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', fontWeight: 600 }}>
            <Sparkles size={12} fill="var(--secondary)" /> Popular
          </span>
        )}
      </div>

      {/* Product Image Frame - Taller card & 10-15% larger framed presentation */}
      <div
        style={{
          height: '240px',
          width: '100%',
          borderRadius: '16px',
          overflow: 'hidden',
          position: 'relative',
          margin: '12px 0',
          border: '1px solid rgba(255, 255, 255, 0.06)',
          boxShadow: 'inset 0 0 20px rgba(0, 0, 0, 0.65)',
          transform: isHovered ? 'translateZ(-15px) scale(0.98)' : 'translateZ(0px) scale(1)',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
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
          src={item.image}
          alt={item.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: item.id === 'masala-fries' 
              ? 'brightness(0.82) contrast(1.15) saturate(0.95)' 
              : 'brightness(1.02) contrast(1.06)',
            transform: isHovered ? 'translateZ(25px) scale(1.15)' : 'translateZ(0px) scale(1)',
            transition: 'transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
          }}
        />
      </div>

      {/* Content description */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', zIndex: 1, flexGrow: 1, textAlign: 'left' }}>
        <h3
          style={{
            fontSize: '1.25rem',
            fontFamily: 'var(--font-menu)',
            fontWeight: 600,
            color: 'white',
            lineHeight: 1.25,
            letterSpacing: '-0.01em',
          }}
        >
          {item.name}
        </h3>
        <p
          style={{
            fontSize: '0.88rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.55,
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {item.description}
        </p>
      </div>

      {/* Pricing / CTA row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '20px',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          paddingTop: '18px',
          zIndex: 1,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Price</span>
          <span style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--secondary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
            ₹{item.price}
          </span>
        </div>

        <motion.button
          onClick={handleAdd}
          whileTap={{ scale: 0.95 }}
          className={`btn ${isAdding ? 'btn-accent' : 'btn-primary'}`}
          style={{
            padding: '0.65rem 1.4rem',
            borderRadius: '50px',
            fontSize: '0.85rem',
            gap: '8px',
            display: 'flex',
            alignItems: 'center',
            border: 'none',
          }}
        >
          {isAdding ? (
            <>
              <Sparkles size={15} />
              Added!
            </>
          ) : (
            <>
              <ShoppingCart size={15} />
              Add to Cart
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
};

const Menu = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Menu' },
    { id: 'chicken', name: 'Legendary Chicken' },
    { id: 'buff', name: 'Buff Specialties' },
    { id: 'veggie', name: 'Crispy Veggie' },
    { id: 'gourmet', name: 'Sides & Towers' }
  ];

  const filteredItems = activeCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section
      id="menu"
      className="section-padding"
      style={{
        backgroundColor: 'var(--bg-primary)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glow overlay */}
      <div
        className="glow-pulse"
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 107, 0, 0.03) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(60px)',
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
          style={{ textAlign: 'center', marginBottom: '4rem' }}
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
            <Flame size={14} fill="var(--primary)" /> Taste the Legacy
          </div>
          <h2 style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3rem)', textTransform: 'uppercase', marginBottom: '14px', letterSpacing: '-0.02em' }}>
            Explore Our <span className="text-gradient-orange">Legendary Menu</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '580px', margin: '0 auto', fontSize: '1.05rem', lineHeight: 1.65 }}>
            Each burger is crafted using fresh local ingredients, oversized premium patties, 
            and our signature house sauces that have defined Pune Camp taste for decades.
          </p>
        </motion.div>

        {/* Category filtering tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '10px',
            flexWrap: 'wrap',
            marginBottom: '3.5rem',
          }}
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="glass"
              style={{
                padding: '0.7rem 1.6rem',
                borderRadius: '30px',
                color: activeCategory === cat.id ? 'black' : 'var(--text-secondary)',
                backgroundColor: activeCategory === cat.id ? 'var(--secondary)' : 'rgba(255,255,255,0.02)',
                borderColor: activeCategory === cat.id ? 'var(--secondary)' : 'rgba(255,255,255,0.05)',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
              }}
            >
              {cat.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Menu Grid Container */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(285px, 1fr))',
            gap: '35px',
            alignItems: 'stretch',
          }}
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div key={item.id} layout style={{ height: '100%' }}>
                <BurgerCard item={item} onAddToCart={onAddToCart} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Menu;
