import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { useIsMobile } from '../hooks/useIsMobile';

const plans = [
  {
    id: 'one',
    label: 'One Bottle',
    price: '$59',
    per: '$59/bottle',
    bottles: 1,
    tag: null,
    desc: '30-day supply',
  },
  {
    id: 'three',
    label: 'Three Bottles',
    price: '$149',
    per: '$49.67/bottle',
    bottles: 3,
    tag: 'MOST POPULAR',
    desc: '90-day supply — see the full transformation',
  },
  {
    id: 'six',
    label: 'Six Bottles',
    price: '$249',
    per: '$41.50/bottle',
    bottles: 6,
    tag: 'BEST VALUE',
    desc: '180-day supply — maximum savings',
  },
];

export function BuySection() {
  const [selected, setSelected] = useState('three');
  const ref = useReveal();
  const isMobile = useIsMobile();

  const selectedPlan = plans.find(p => p.id === selected)!;

  return (
    <section
      id="buy"
      style={{
        background: '#f2ede3',
        padding: isMobile ? '72px 0' : '120px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '1px',
        background: 'rgba(0,0,0,0.08)',
      }} />

      <div ref={ref} style={{ maxWidth: '1200px', margin: '0 auto', padding: isMobile ? '0 20px' : '0 40px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
          gap: isMobile ? '40px' : '80px',
          alignItems: 'center',
        }}>

          {/* Product image — on mobile shown after buy form title */}
          {!isMobile && (
            <div className="reveal">
              <div style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '520px',
              }}>
                <div style={{
                  position: 'absolute',
                  width: '380px',
                  height: '380px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(140,90,180,0.12) 0%, transparent 70%)',
                }} />

                <img
                  src="/product-bottle.png"
                  alt="Prime Ingredients NMN 1000mg"
                  style={{
                    width: '360px',
                    height: '360px',
                    objectFit: 'contain',
                    position: 'relative',
                    zIndex: 1,
                    filter: 'drop-shadow(0 24px 60px rgba(80,40,120,0.25)) drop-shadow(0 4px 16px rgba(0,0,0,0.15))',
                  }}
                />

                <div style={{
                  position: 'absolute',
                  top: '30px',
                  right: '10px',
                  background: '#1a1710',
                  borderRadius: '8px',
                  padding: '14px 18px',
                  textAlign: 'center',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '24px', color: '#b8954a', fontWeight: 400, lineHeight: 1 }}>90</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '9px', color: '#8a8478', letterSpacing: '0.15em', marginTop: '4px' }}>DAY GUARANTEE</div>
                </div>

                <div style={{
                  position: 'absolute',
                  bottom: '30px',
                  left: '10px',
                  background: '#1a1710',
                  borderRadius: '8px',
                  padding: '12px 16px',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                }}>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: '#b8954a', letterSpacing: '0.12em', marginBottom: '4px' }}>FREE SHIPPING</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#6a6460' }}>Orders $100+</div>
                </div>

                <div style={{
                  position: 'absolute',
                  bottom: '130px',
                  right: '10px',
                  background: 'rgba(184,149,74,0.08)',
                  border: '1px solid rgba(184,149,74,0.3)',
                  borderRadius: '8px',
                  padding: '10px 14px',
                }}>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#b8954a', letterSpacing: '0.06em' }}>★ 4.9 · 3,247 reviews</div>
                </div>
              </div>
            </div>
          )}

          {/* Buy form */}
          <div className="reveal reveal-delay-1">
            <span className="section-label" style={{ color: '#b8954a', display: 'block', marginBottom: '20px' }}>
              Order Now
            </span>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: isMobile ? '32px' : 'clamp(32px, 4vw, 52px)',
              fontWeight: 300,
              color: '#1a1710',
              lineHeight: 1.1,
              margin: '0 0 12px 0',
            }}>
              Prime Ingredients
              <br />
              <em style={{ fontStyle: 'italic' }}>NMN 1,000mg</em>
            </h2>

            {/* Mobile product image — inline after title */}
            {isMobile && (
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
                margin: '24px 0',
              }}>
                <div style={{
                  position: 'absolute',
                  width: '220px',
                  height: '220px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(140,90,180,0.12) 0%, transparent 70%)',
                }} />
                <img
                  src="/product-bottle.png"
                  alt="Prime Ingredients NMN 1000mg"
                  style={{
                    width: '220px',
                    height: '220px',
                    objectFit: 'contain',
                    position: 'relative',
                    zIndex: 1,
                    filter: 'drop-shadow(0 12px 32px rgba(80,40,120,0.2)) drop-shadow(0 2px 8px rgba(0,0,0,0.1))',
                  }}
                />
              </div>
            )}

            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '16px',
              color: '#5a5448',
              margin: '0 0 8px 0',
              lineHeight: 1.6,
            }}>
              Ultimate 10-in-1 formula. The highest-dose NMN available,
              with BioPerine® for 30% better absorption.
            </p>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '13px',
              color: '#8a8478',
              margin: '0 0 28px 0',
            }}>
              30 Vegetarian Capsules · Clean Ingredients Only · cGMP Certified
            </p>

            {/* Plan selector */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
              {plans.map((plan) => (
                <button
                  key={plan.id}
                  onClick={() => setSelected(plan.id)}
                  style={{
                    background: selected === plan.id ? '#1a1710' : 'transparent',
                    border: selected === plan.id ? '2px solid #b8954a' : '2px solid rgba(0,0,0,0.12)',
                    borderRadius: '6px',
                    padding: isMobile ? '14px 16px' : '20px 24px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transition: 'all 0.2s ease',
                    textAlign: 'left',
                    position: 'relative',
                  }}
                >
                  {plan.tag && (
                    <span style={{
                      position: 'absolute',
                      top: '-10px',
                      left: '16px',
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '9px',
                      fontWeight: 700,
                      letterSpacing: '0.15em',
                      color: '#f2ede3',
                      background: '#b8954a',
                      padding: '3px 10px',
                      borderRadius: '2px',
                    }}>
                      {plan.tag}
                    </span>
                  )}
                  <div>
                    <div style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: isMobile ? '14px' : '15px',
                      fontWeight: 600,
                      color: selected === plan.id ? '#f0ebe0' : '#1a1710',
                      marginBottom: '3px',
                    }}>
                      {plan.label}
                    </div>
                    <div style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '13px',
                      color: '#8a8478',
                    }}>
                      {plan.desc}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: isMobile ? '22px' : '28px',
                      fontWeight: 300,
                      color: selected === plan.id ? '#b8954a' : '#1a1710',
                      lineHeight: 1,
                    }}>
                      {plan.price}
                    </div>
                    <div style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '12px',
                      color: '#8a8478',
                      marginTop: '3px',
                    }}>
                      {plan.per}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Main CTA */}
            <a
              href="https://tryprimeingredients.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
              style={{ width: '100%', display: 'block', textAlign: 'center', marginBottom: '14px' }}
            >
              Add to Cart — {selectedPlan.price}
            </a>

            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '13px',
              color: '#8a8478',
              textAlign: 'center',
              margin: '0 0 28px 0',
            }}>
              Secure checkout · Free US shipping on $100+ · 90-day guarantee
            </p>

            {/* Trust icons */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '12px',
              paddingTop: '20px',
              borderTop: '1px solid rgba(0,0,0,0.08)',
            }}>
              {[
                { icon: '🔒', text: 'SSL Secured' },
                { icon: '↩', text: '90-Day Returns' },
                { icon: '✓', text: 'cGMP Certified' },
              ].map((item) => (
                <div key={item.text} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '18px', marginBottom: '6px' }}>{item.icon}</div>
                  <div style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '12px',
                    color: '#8a8478',
                  }}>
                    {item.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
