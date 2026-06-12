import { useIsMobile } from '../hooks/useIsMobile';

export default function Footer() {
  const isMobile = useIsMobile();

  return (
    <footer
      style={{
        background: '#07060a',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: isMobile ? '56px 0 32px' : '80px 0 40px',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: isMobile ? '0 20px' : '0 40px' }}>
        {/* Top row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr 1fr 1fr',
          gap: isMobile ? '32px' : '48px',
          marginBottom: isMobile ? '40px' : '64px',
          paddingBottom: isMobile ? '40px' : '64px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}>
          {/* Brand */}
          <div>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '22px',
              fontWeight: 400,
              color: '#f0ebe0',
              letterSpacing: '0.05em',
              marginBottom: '16px',
            }}>
              Prime<br />Ingredients
            </div>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '13px',
              color: '#4a4540',
              lineHeight: 1.8,
              margin: '0 0 24px 0',
            }}>
              Premium NMN formulated for women 55–70.
              No compromises, no fillers, no excuses.
            </p>
            <a
              href="https://tryprimeingredients.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '13px',
                color: '#b8954a',
                textDecoration: 'none',
                borderBottom: '1px solid rgba(184,149,74,0.3)',
                paddingBottom: '2px',
              }}
            >
              tryprimeingredients.com
            </a>
          </div>

          {/* Product */}
          <div>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '11px',
              color: '#4a4540',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              margin: '0 0 20px 0',
            }}>
              Product
            </p>
            {['NMN 1,000mg', 'Ingredients', 'The Science', 'Reviews', 'FAQ'].map((item) => (
              <div key={item} style={{ marginBottom: '12px' }}>
                <a href="#" style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '14px',
                  color: '#6a6460',
                  textDecoration: 'none',
                }}>
                  {item}
                </a>
              </div>
            ))}
          </div>

          {/* Company */}
          <div>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '11px',
              color: '#4a4540',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              margin: '0 0 20px 0',
            }}>
              Company
            </p>
            {['About Us', 'Our Standards', 'Press', 'Contact', 'Affiliate Program'].map((item) => (
              <div key={item} style={{ marginBottom: '12px' }}>
                <a href="#" style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '14px',
                  color: '#6a6460',
                  textDecoration: 'none',
                }}>
                  {item}
                </a>
              </div>
            ))}
          </div>

          {/* Support */}
          <div>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '11px',
              color: '#4a4540',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              margin: '0 0 20px 0',
            }}>
              Support
            </p>
            {['Track Order', 'Returns', 'Shipping Info', 'Privacy Policy', 'Terms of Service'].map((item) => (
              <div key={item} style={{ marginBottom: '12px' }}>
                <a href="#" style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '14px',
                  color: '#6a6460',
                  textDecoration: 'none',
                }}>
                  {item}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* FDA Disclaimer */}
        <div style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.04)',
          borderRadius: '4px',
          padding: isMobile ? '16px' : '24px 28px',
          marginBottom: '32px',
        }}>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '12px',
            color: '#3a3530',
            lineHeight: 1.8,
            margin: 0,
          }}>
            <strong style={{ color: '#4a4540' }}>FDA Disclaimer:</strong> These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease. Individual results may vary. This website is for informational purposes only. Always consult your physician before starting any new supplement regimen, especially if you are pregnant, nursing, have a medical condition, or are taking medications.
          </p>
        </div>

        {/* Bottom bar */}
        <div style={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          justifyContent: 'space-between',
          alignItems: isMobile ? 'flex-start' : 'center',
          gap: '16px',
        }}>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '12px',
            color: '#3a3530',
            margin: 0,
          }}>
            © 2025 Prime Ingredients. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['Privacy', 'Terms', 'Accessibility'].map((item) => (
              <a key={item} href="#" style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '12px',
                color: '#3a3530',
                textDecoration: 'none',
              }}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
