import { useReveal } from '../hooks/useReveal';
import { useIsMobile } from '../hooks/useIsMobile';

const credentials = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="8" width="24" height="18" rx="2" stroke="#b8954a" strokeWidth="1.5" />
        <path d="M4 13h24" stroke="#b8954a" strokeWidth="1.5" />
        <path d="M10 20h4M18 20h4" stroke="#b8954a" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M12 8V6M20 8V6" stroke="#b8954a" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'GMP Certified',
    desc: 'Manufactured in an FDA-registered, GMP-certified facility in the United States. Every batch meets pharmaceutical-grade standards.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4L6 8v8c0 5.5 4.3 10.7 10 12 5.7-1.3 10-6.5 10-12V8L16 4z" stroke="#b8954a" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M11 16l3.5 3.5L21 12" stroke="#b8954a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Third-Party Tested',
    desc: 'Every batch is independently verified for purity, potency, and the absence of heavy metals, pesticides, and contaminants.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="11" stroke="#b8954a" strokeWidth="1.5" />
        <path d="M16 10v6l4 2" stroke="#b8954a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Science-Backed',
    desc: 'Every formulation decision is grounded in peer-reviewed research from institutions like Harvard, Washington University, and Keio University.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4C9.4 4 4 9.4 4 16s5.4 12 12 12 12-5.4 12-12S22.6 4 16 4z" stroke="#b8954a" strokeWidth="1.5" />
        <path d="M12 16l2.5 2.5L20 12" stroke="#b8954a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'No Compromises',
    desc: 'No fillers, binders, artificial colors, or unnecessary additives. What\'s on the label is what\'s in the capsule — nothing more.',
  },
];

export function About() {
  const ref = useReveal();
  const isMobile = useIsMobile();

  return (
    <section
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
        {/* Split layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
          gap: isMobile ? '40px' : '80px',
          alignItems: 'center',
          marginBottom: isMobile ? '56px' : '100px',
        }}>
          {/* Left */}
          <div className="reveal">
            <span className="section-label" style={{ color: '#b8954a', display: 'block', marginBottom: '20px' }}>
              Our Standard
            </span>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: isMobile ? '34px' : 'clamp(36px, 4.5vw, 60px)',
              fontWeight: 300,
              color: '#1a1710',
              lineHeight: 1.1,
              margin: '0 0 28px 0',
            }}>
              Built for women
              <br />
              who demand
              <br />
              <em style={{ fontStyle: 'italic' }}>more from life</em>
            </h2>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: isMobile ? '15px' : '17px',
              color: '#5a5448',
              lineHeight: 1.8,
              margin: '0 0 20px 0',
            }}>
              Prime Ingredients was founded on one belief: the supplements designed for women 55–70 aren't good enough. They underdose. They over-promise. They treat aging as a problem to be hidden rather than biology to be optimized.
            </p>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: isMobile ? '15px' : '17px',
              color: '#5a5448',
              lineHeight: 1.8,
              margin: 0,
            }}>
              We set out to make the supplement we couldn't find — pharmaceutical-grade NMN, at the dose that actually works, with the one additive that makes the difference.
            </p>
          </div>

          {/* Right: quote block */}
          <div className="reveal reveal-delay-1">
            <div style={{
              background: '#1a1710',
              borderRadius: '4px',
              padding: isMobile ? '32px 24px' : '56px 48px',
              position: 'relative',
            }}>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: isMobile ? '80px' : '120px',
                color: 'rgba(184,149,74,0.15)',
                lineHeight: 0.8,
                marginBottom: '20px',
                userSelect: 'none',
              }}>
                "
              </div>
              <p style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: isMobile ? '18px' : '24px',
                fontWeight: 300,
                color: '#f0ebe0',
                lineHeight: 1.5,
                margin: '0 0 28px 0',
                fontStyle: 'italic',
              }}>
                NAD+ decline is not inevitable. It's addressable. The question is whether you choose to address it.
              </p>
              <div>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '13px',
                  color: '#b8954a',
                  margin: '0 0 4px 0',
                  letterSpacing: '0.1em',
                }}>
                  DR. DAVID SINCLAIR
                </p>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '13px',
                  color: '#4a4540',
                  margin: 0,
                }}>
                  Harvard Medical School, Author of <em>Lifespan</em>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Credentials grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
          gap: '1px',
          background: 'rgba(0,0,0,0.08)',
          border: '1px solid rgba(0,0,0,0.08)',
          borderRadius: '4px',
          overflow: 'hidden',
        }}>
          {credentials.map((cred, i) => (
            <div
              key={cred.title}
              className={`reveal reveal-delay-${i + 1}`}
              style={{
                background: '#f2ede3',
                padding: isMobile ? '28px 20px' : '40px 32px',
              }}
            >
              <div style={{ marginBottom: '16px' }}>{cred.icon}</div>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: isMobile ? '17px' : '20px',
                fontWeight: 400,
                color: '#1a1710',
                margin: '0 0 10px 0',
              }}>
                {cred.title}
              </h3>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: isMobile ? '13px' : '14px',
                color: '#5a5448',
                lineHeight: 1.7,
                margin: 0,
              }}>
                {cred.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Research logos strip */}
        <div className="reveal reveal-delay-2" style={{ marginTop: isMobile ? '40px' : '64px', textAlign: 'center' }}>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '11px',
            color: '#8a8478',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: '24px',
          }}>
            Research cited from
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: isMobile ? '20px' : '48px',
            flexWrap: 'wrap',
            alignItems: 'center',
          }}>
            {['Harvard Medical School', 'Washington University', 'Cell Metabolism Journal', 'Keio University', 'NIH'].map((org) => (
              <div
                key={org}
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: isMobile ? '13px' : '15px',
                  fontWeight: 400,
                  color: '#8a8478',
                  letterSpacing: '0.02em',
                }}
              >
                {org}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
