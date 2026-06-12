import { useReveal } from '../hooks/useReveal';
import { useIsMobile } from '../hooks/useIsMobile';

const milestones = [
  {
    day: 'Day 7',
    title: 'First Signals',
    points: ['Deeper, more restorative sleep', 'Waking without the usual fog', 'Subtle but noticeable energy lift'],
    color: '#b8954a22',
    border: '#b8954a44',
  },
  {
    day: 'Day 30',
    title: 'The Shift',
    points: ['Sustained energy through the afternoon', 'Sharper focus & mental clarity', 'Skin feels more hydrated, luminous'],
    color: '#b8954a33',
    border: '#b8954a66',
  },
  {
    day: 'Day 60',
    title: 'Real Change',
    points: ['Exercise recovery noticeably faster', 'Mood more stable, less afternoon dip', 'Friends asking "what are you doing?"'],
    color: '#b8954a44',
    border: '#b8954a88',
  },
  {
    day: 'Day 90',
    title: 'New Normal',
    points: ['NAD+ levels measurably restored', 'Vitality that feels like a decade younger', 'The version of you that never left'],
    color: '#b8954a55',
    border: '#b8954aaa',
  },
];

export function Timeline() {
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
        inset: 0,
        backgroundImage: 'radial-gradient(ellipse 60% 40% at 50% 100%, rgba(184,149,74,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div ref={ref} style={{ maxWidth: '1200px', margin: '0 auto', padding: isMobile ? '0 20px' : '0 40px' }}>
        {/* Header */}
        <div className="reveal" style={{ marginBottom: isMobile ? '48px' : '80px', textAlign: 'center' }}>
          <span
            className="section-label"
            style={{ color: '#b8954a', marginBottom: '20px', display: 'block' }}
          >
            Your Timeline
          </span>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: isMobile ? '36px' : 'clamp(40px, 5vw, 68px)',
              fontWeight: 300,
              color: '#f0ebe0',
              lineHeight: 1.1,
              margin: '0 auto 20px',
              maxWidth: '620px',
            }}
          >
            What to expect,
            <br />
            <em style={{ fontStyle: 'italic', color: '#b8954a' }}>week by week</em>
          </h2>
          <p style={{
            color: '#8a8478',
            fontSize: isMobile ? '15px' : '17px',
            maxWidth: '480px',
            lineHeight: 1.7,
            margin: '0 auto',
            fontFamily: "'DM Sans', sans-serif",
          }}>
            Real results reported by women 55–70 in our clinical observations.
          </p>
        </div>

        {/* Cards */}
        <div style={{ position: 'relative' }}>
          {/* Horizontal connector line — desktop only */}
          {!isMobile && (
            <div style={{
              position: 'absolute',
              top: '60px',
              left: '10%',
              right: '10%',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, rgba(184,149,74,0.3), rgba(184,149,74,0.6), rgba(184,149,74,0.3), transparent)',
              zIndex: 0,
            }} />
          )}

          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
            gap: isMobile ? '20px' : '24px',
            position: 'relative',
            zIndex: 1,
          }}>
            {milestones.map((m, i) => (
              <div
                key={m.day}
                className={`reveal reveal-delay-${i + 1}`}
                style={{ display: 'flex', flexDirection: isMobile ? 'row' : 'column', alignItems: isMobile ? 'flex-start' : 'center', gap: isMobile ? '20px' : '0' }}
              >
                {/* Day bubble */}
                <div style={{
                  width: isMobile ? '80px' : '120px',
                  height: isMobile ? '80px' : '120px',
                  flexShrink: 0,
                  borderRadius: '50%',
                  background: m.color,
                  border: `1px solid ${m.border}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: isMobile ? '0' : '32px',
                  backdropFilter: 'blur(10px)',
                }}>
                  <span style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: isMobile ? '20px' : '28px',
                    fontWeight: 600,
                    color: '#b8954a',
                    lineHeight: 1,
                  }}>
                    {m.day.split(' ')[1]}
                  </span>
                  <span style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '10px',
                    color: '#8a8478',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    marginTop: '3px',
                  }}>
                    DAY
                  </span>
                </div>

                {/* Content card */}
                <div style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '4px',
                  padding: isMobile ? '20px' : '32px 24px',
                  width: '100%',
                  flex: isMobile ? '1' : 'unset',
                }}>
                  <h3 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: isMobile ? '18px' : '22px',
                    fontWeight: 400,
                    color: '#f0ebe0',
                    margin: '0 0 16px 0',
                  }}>
                    {m.title}
                  </h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {m.points.map((p, pi) => (
                      <li key={pi} style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '14px',
                        color: '#8a8478',
                        lineHeight: 1.6,
                        padding: '7px 0',
                        borderBottom: pi < m.points.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                      }}>
                        <span style={{ color: '#b8954a', marginTop: '2px', flexShrink: 0 }}>—</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="reveal" style={{
          textAlign: 'center',
          color: '#4a4540',
          fontSize: '12px',
          fontFamily: "'DM Sans', sans-serif",
          marginTop: '48px',
          lineHeight: 1.6,
        }}>
          Individual results vary. These statements represent self-reported experiences from our community.
        </p>
      </div>
    </section>
  );
}
