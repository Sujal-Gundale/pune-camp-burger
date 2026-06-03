import React from 'react';
import { X, Trash2, Plus, Minus, MessageSquare, ShoppingBag } from 'lucide-react';

const Cart = ({ isOpen, onClose, cart, onUpdateQuantity, onRemoveItem }) => {
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.05); // 5% GST
  const total = subtotal + tax;

  const handleWhatsAppCheckout = () => {
    if (cart.length === 0) return;

    let message = `🍔 *CAMP BURGER ORDER* 🍔\n`;
    message += `------------------------------------\n`;
    message += `*Items ordered:*\n`;
    
    cart.forEach(item => {
      message += `• ${item.quantity}x ${item.name} (₹${item.price} each) - *₹${item.price * item.quantity}*\n`;
    });

    message += `------------------------------------\n`;
    message += `*Subtotal:* ₹${subtotal}\n`;
    message += `*GST (5%):* ₹${tax}\n`;
    message += `*Grand Total: ₹${total}*\n`;
    message += `------------------------------------\n`;
    message += `Please confirm my order. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/912026343210?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      {/* Backdrop overlay */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.75)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          zIndex: 1050,
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'auto' : 'none',
          transition: 'opacity 0.4s ease',
        }}
      />

      {/* Cart Drawer */}
      <div
        className="glass"
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          maxWidth: '460px',
          zIndex: 1100,
          boxShadow: '-10px 0 40px rgba(0, 0, 0, 0.8)',
          display: 'flex',
          flexDirection: 'column',
          borderLeft: '1px solid rgba(255, 81, 0, 0.1)',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '24px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={22} style={{ color: 'var(--primary)' }} />
            <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)', margin: 0 }}>
              Your Feast <span style={{ color: 'var(--secondary)', fontSize: '0.9rem' }}>({cart.length} items)</span>
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Cart"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: 'none',
              color: 'white',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 81, 0, 0.15)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)'}
          >
            <X size={18} />
          </button>
        </div>

        {/* Cart Items Area */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          {cart.length === 0 ? (
            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 81, 0, 0.05)',
                  border: '1px dashed rgba(255, 81, 0, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-muted)',
                }}
              >
                <ShoppingBag size={36} style={{ color: 'rgba(255, 81, 0, 0.5)' }} />
              </div>
              <div>
                <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: '6px' }}>Your cart is empty</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Add Pune's legendary burgers to start your feast!
                </p>
              </div>
              <button
                onClick={onClose}
                className="btn btn-secondary"
                style={{ fontSize: '0.85rem', padding: '0.6rem 1.5rem', marginTop: '10px' }}
              >
                Explore Menu
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  gap: '16px',
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  padding: '12px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.03)',
                  alignItems: 'center',
                  position: 'relative',
                }}
              >
                {/* Item Image */}
                <div
                  style={{
                    width: '70px',
                    height: '70px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(255,255,255,0.05)',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>

                {/* Details */}
                <div style={{ flex: 1 }}>
                  <h4
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1rem',
                      fontWeight: 600,
                      marginBottom: '4px',
                      color: '#fff',
                    }}
                  >
                    {item.name}
                  </h4>
                  <div
                    style={{
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      color: 'var(--secondary)',
                      marginBottom: '8px',
                    }}
                  >
                    ₹{item.price}
                  </div>

                  {/* Quantity Actions */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        backgroundColor: 'rgba(255,255,255,0.05)',
                        borderRadius: '20px',
                        padding: '2px 8px',
                        border: '1px solid rgba(255,255,255,0.05)',
                      }}
                    >
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'white',
                          cursor: 'pointer',
                          display: 'flex',
                          padding: '4px',
                        }}
                      >
                        <Minus size={14} />
                      </button>
                      <span
                        style={{
                          minWidth: '24px',
                          textAlign: 'center',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                        }}
                      >
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'white',
                          cursor: 'pointer',
                          display: 'flex',
                          padding: '4px',
                        }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => onRemoveItem(item.id)}
                  aria-label="Remove item"
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: '8px',
                    alignSelf: 'center',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#ff4444'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Summary */}
        {cart.length > 0 && (
          <div
            style={{
              padding: '24px',
              borderTop: '1px solid rgba(255, 255, 255, 0.05)',
              backgroundColor: 'rgba(10, 10, 12, 0.4)',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            {/* Calculation */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                <span>GST (5%)</span>
                <span>₹{tax}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  color: 'white',
                  fontSize: '1.2rem',
                  fontWeight: 800,
                  fontFamily: 'var(--font-display)',
                  borderTop: '1px dashed rgba(255, 255, 255, 0.1)',
                  paddingTop: '12px',
                  marginTop: '4px',
                }}
              >
                <span>Total Amount</span>
                <span style={{ color: 'var(--secondary)' }}>₹{total}</span>
              </div>
            </div>

            {/* Checkout via WhatsApp */}
            <button
              onClick={handleWhatsAppCheckout}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                fontSize: '1rem',
              }}
            >
              <MessageSquare size={20} fill="white" />
              Order via WhatsApp
            </button>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              Your order details will be pre-filled automatically on WhatsApp!
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
