import { useReveal } from '../hooks/useReveal';
import { useIsMobile } from '../hooks/useIsMobile';

const ingredients = [
  {
    name: 'NMN',
    full: 'Nicotinamide Mononucleotide',
    dose: '1,000mg',
    badge: 'PRIMARY',
    description: 'The most direct NAD+ precursor. Unlike NR or niacin, NMN enters cells intact via dedicated transporters (Slc12a8), converting to NAD+ in minutes — not hours.',
    benefits: ['Restores cellular NAD+ levels', 'Activates sirtuins (longevity enzymes)', 'Supports DNA repair mechanisms', 'Improves mitochondrial efficiency'],
    study: 'Published in Cell Metabolism (Yoshino et al., 2021): 10 weeks of NMN supplementation improved muscle insulin sensitivity in postmenopausal women.',
  },
  {
    name: 'BioPerine®',
    full: 'Standardized Black Pepper Extract',
    dose: '5mg',
    badge: 'AMPLIFIER',
    description: 'Patented piperine extract clinically shown to increase bioavailability of nutrients by up to 30%. Without it, much of your NMN passes through before absorption.',
    benefits: ['30% increase in NMN absorption', 'Patented & clinically validated', 'Thermogenic activation support', 'Zero interference with NMN action'],
    study: 'Bioavailability Enhancement: BioPerine® is the only source of piperine to obtain a U.S. patent for its bioavailability enhancing properties.',
  },
];

export function Ingredients() {
  const ref = useReveal();
  const isMobile = useIsMobile();

  return (
    <section
      style={{
        background: '#07060a',
        padding: isMobile ? '72px 0' : '120px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'absolute',
        top: '-200px',
        right: '-200px',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(184,149,74,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <svg
        style={{
          position: 'absolute',
          bottom: '80px',
          left: '40px',
          opacity: 0.04,
          width: '320px',
          height: '320px',
        }}
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="100" cy="100" r="8" fill="#b8954a" />
        <circle cx="60" cy="60" r="6" fill="#b8954a" />
        <circle cx="140" cy="60" r="6" fill="#b8954a" />
        <circle cx="60" cy="140" r="6" fill="#b8954a" />
        <circle cx="140" cy="140" r="6" fill="#b8954a" />
        <circle cx="30" cy="100" r="4" fill="#b8954a" />
        <circle cx="170" cy="100" r="4" fill="#b8954a" />
        <line x1="100" y1="100" x2="60" y2="60" stroke="#b8954a" strokeWidth="1.5" />
        <line x1="100" y1="100" x2="140" y2="60" stroke="#b8954a" strokeWidth="1.5" />
        <line x1="100" y1="100" x2="60" y2="140" stroke="#b8954a" strokeWidth="1.5" />
        <line x1="100" y1="100" x2="140" y2="140" stroke="#b8954a" strokeWidth="1.5" />
        <line x1="100" y1="100" x2="30" y2="100" stroke="#b8954a" strokeWidth="1.5" />
        <line x1="100" y1="100" x2="170" y2="100" stroke="#b8954a" strokeWidth="1.5" />
      </svg>

      <div ref={ref} style={{ maxWidth: '1200px', margin: '0 auto', padding: isMobile ? '0 20px' : '0 40px' }}>
        {/* Header */}
        <div className="reveal" style={{ marginBottom: isMobile ? '40px' : '80px' }}>
          <span
            className="section-label"
            style={{ color: '#b8954a', marginBottom: '20px', display: 'block' }}
          >
            What's Inside
          </span>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: isMobile ? '36px' : 'clamp(40px, 5vw, 68px)',
              fontWeight: 300,
              color: '#f0ebe0',
              lineHeight: 1.1,
              margin: '0 0 24px 0',
              maxWidth: '560px',
            }}
          >
            Two ingredients.
            <br />
            <em style={{ fontStyle: 'italic' }}>One purpose.</em>
          </h2>
          <p style={{
            color: '#8a8478',
            fontSize: isMobile ? '15px' : '17px',
            maxWidth: '440px',
            lineHeight: 1.7,
            fontFamily: "'DM Sans', sans-serif",
          }}>
            No fillers. No proprietary blends. Just the exact compounds your body needs — at therapeutic doses.
          </p>
        </div>

        {/* Ingredient cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {ingredients.map((ing, i) => (
            <div
              key={ing.name}
              className={`reveal reveal-delay-${i + 1}`}
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                gap: '0',
                background: i === 0 ? 'rgba(184,149,74,0.04)' : 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '4px',
                overflow: 'hidden',
              }}
            >
              {/* Left: ingredient info */}
              <div style={{
                padding: isMobile ? '28px 20px' : '56px 48px',
                borderRight: isMobile ? 'none' : '1px solid rgba(255,255,255,0.06)',
                borderBottom: isMobile ? '1px solid rgba(255,255,255,0.06)' : 'none',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                  <span style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '10px',
                    letterSpacing: '0.2em',
                    color: '#b8954a',
                    background: 'rgba(184,149,74,0.12)',
                    border: '1px solid rgba(184,149,74,0.3)',
                    padding: '4px 12px',
                    borderRadius: '2px',
                  }}>
                    {ing.badge}
                  </span>
                  <span style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '13px',
                    color: '#4a4540',
                    letterSpacing: '0.05em',
                  }}>
                    {ing.dose} per serving
                  </span>
                </div>

                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: isMobile ? '36px' : '48px',
                  fontWeight: 300,
                  color: '#f0ebe0',
                  margin: '0 0 8px 0',
                  lineHeight: 1,
                }}>
                  {ing.name}
                </h3>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '13px',
                  color: '#8a8478',
                  margin: '0 0 24px 0',
                  letterSpacing: '0.03em',
                }}>
                  {ing.full}
                </p>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '15px',
                  color: '#8a8478',
                  lineHeight: 1.75,
                  margin: 0,
                }}>
                  {ing.description}
                </p>
              </div>

              {/* Right: benefits + study */}
              <div style={{ padding: isMobile ? '28px 20px' : '56px 48px' }}>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '11px',
                  letterSpacing: '0.2em',
                  color: '#4a4540',
                  textTransform: 'uppercase',
                  margin: '0 0 24px 0',
                }}>
                  Benefits
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px 0' }}>
                  {ing.benefits.map((b, bi) => (
                    <li key={bi} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '15px',
                      color: '#f0ebe0',
                      padding: '11px 0',
                      borderBottom: bi < ing.benefits.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                    }}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
                        <path d="M3 8L6.5 11.5L13 4.5" stroke="#b8954a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>

                <div style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderLeft: '3px solid #b8954a',
                  padding: '18px 20px',
                  borderRadius: '0 2px 2px 0',
                }}>
                  <p style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '13px',
                    color: '#6a6460',
                    lineHeight: 1.7,
                    margin: 0,
                    fontStyle: 'italic',
                  }}>
                    {ing.study}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Clean label callout */}
        <div className="reveal reveal-delay-3" style={{
          marginTop: '40px',
          display: 'flex',
          gap: isMobile ? '20px' : '32px',
          justifyContent: 'center',
          flexWrap: 'wrap',
        }}>
          {['GMP Certified', 'Third-Party Tested', 'No Fillers', 'Vegan Capsules', 'Made in USA'].map((item) => (
            <div key={item} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '13px',
              color: '#6a6460',
            }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7L5.5 10.5L12 3.5" stroke="#b8954a" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
