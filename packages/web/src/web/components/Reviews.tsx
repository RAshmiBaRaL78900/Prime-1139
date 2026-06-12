import { useReveal } from '../hooks/useReveal';
import { useIsMobile } from '../hooks/useIsMobile';

const reviews = [
  {
    name: 'Margaret T.',
    age: '62, Oregon',
    stars: 5,
    title: '"I forgot what this felt like"',
    body: 'Three weeks in and I\'m waking up before my alarm. My husband noticed the difference before I did. I thought the fatigue was just aging — turns out it was fixable.',
  },
  {
    name: 'Linda K.',
    age: '58, Florida',
    stars: 5,
    title: '"My skin is glowing again"',
    body: 'I started this for energy but the skin changes caught me off guard. My dermatologist asked what I\'d changed. I\'m 58 and my skin looks better than it did at 50.',
  },
  {
    name: 'Diane R.',
    age: '67, Texas',
    stars: 5,
    title: '"Sharp mind, every day"',
    body: 'The brain fog I\'d accepted as normal is just... gone. I\'m reading more, remembering more. My daughter says I seem like myself again. That hit me hard.',
  },
  {
    name: 'Susan W.',
    age: '61, California',
    stars: 5,
    title: '"Worth every penny"',
    body: 'I\'ve tried so many supplements. This is the first one where I actually felt something in the first week. The 1000mg dose makes the difference — don\'t go lower.',
  },
  {
    name: 'Carol M.',
    age: '55, New York',
    stars: 5,
    title: '"My trainer noticed my recovery"',
    body: 'I do pilates 4x a week. After 6 weeks on NMN, my recovery is dramatically faster. Less soreness, more motivation. I feel competitive again.',
  },
  {
    name: 'Barbara J.',
    age: '70, Arizona',
    stars: 5,
    title: '"Skeptical at first, converted now"',
    body: 'My daughter pushed me to try this. I was skeptical — at 70 I\'ve heard a lot of promises. But 45 days in, I\'m sleeping better and my joints feel more comfortable.',
  },
];

const Stars = ({ count }: { count: number }) => (
  <div style={{ display: 'flex', gap: '3px' }}>
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#b8954a">
        <path d="M7 1l1.5 4h4l-3.3 2.4 1.3 4L7 9 3.5 11.4l1.3-4L1.5 5h4z" />
      </svg>
    ))}
  </div>
);

export function Reviews() {
  const ref = useReveal();
  const isMobile = useIsMobile();

  return (
    <section
      style={{
        background: '#0c0b0f',
        padding: isMobile ? '72px 0' : '120px 0',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <div ref={ref} style={{ maxWidth: '1200px', margin: '0 auto', padding: isMobile ? '0 20px' : '0 40px', marginBottom: '48px' }}>
        <div className="reveal" style={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          justifyContent: 'space-between',
          alignItems: isMobile ? 'flex-start' : 'flex-end',
          gap: '24px',
        }}>
          <div>
            <span className="section-label" style={{ color: '#b8954a', display: 'block', marginBottom: '20px' }}>
              Real Stories
            </span>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: isMobile ? '36px' : 'clamp(36px, 4.5vw, 60px)',
              fontWeight: 300,
              color: '#f0ebe0',
              lineHeight: 1.1,
              margin: 0,
            }}>
              Women 55–70,
              <br />
              <em style={{ fontStyle: 'italic' }}>transformed</em>
            </h2>
          </div>
          <div style={{ textAlign: isMobile ? 'left' : 'right' }}>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: isMobile ? '44px' : '56px',
              fontWeight: 300,
              color: '#b8954a',
              lineHeight: 1,
            }}>
              4.9
            </div>
            <Stars count={5} />
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '13px',
              color: '#8a8478',
              margin: '8px 0 0 0',
            }}>
              from 3,247 verified reviews
            </p>
          </div>
        </div>
      </div>

      {/* Scrolling marquee row 1 */}
      <div style={{ overflow: 'hidden', marginBottom: '24px' }}>
        <div
          className="marquee-track"
          style={{
            display: 'flex',
            gap: '24px',
            width: 'max-content',
          }}
        >
          {[...reviews, ...reviews].map((r, i) => (
            <div
              key={i}
              style={{
                width: isMobile ? '280px' : '320px',
                flexShrink: 0,
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '4px',
                padding: isMobile ? '24px' : '32px',
              }}
            >
              <Stars count={r.stars} />
              <h4 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '18px',
                fontWeight: 400,
                color: '#f0ebe0',
                margin: '16px 0 12px 0',
                lineHeight: 1.3,
              }}>
                {r.title}
              </h4>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '14px',
                color: '#8a8478',
                lineHeight: 1.7,
                margin: '0 0 20px 0',
              }}>
                {r.body}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'rgba(184,149,74,0.15)',
                  border: '1px solid rgba(184,149,74,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '14px',
                  color: '#b8954a',
                  flexShrink: 0,
                }}>
                  {r.name[0]}
                </div>
                <div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: '#f0ebe0', margin: 0, fontWeight: 500 }}>{r.name}</p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#4a4540', margin: 0 }}>Age {r.age}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scrolling marquee row 2 — reverse */}
      <div style={{ overflow: 'hidden' }}>
        <div
          className="marquee-track"
          style={{
            display: 'flex',
            gap: '24px',
            width: 'max-content',
            animationDirection: 'reverse',
          }}
        >
          {[...reviews.slice(3), ...reviews.slice(3)].map((r, i) => (
            <div
              key={i}
              style={{
                width: isMobile ? '280px' : '320px',
                flexShrink: 0,
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '4px',
                padding: isMobile ? '24px' : '32px',
              }}
            >
              <Stars count={r.stars} />
              <h4 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '18px',
                fontWeight: 400,
                color: '#f0ebe0',
                margin: '16px 0 12px 0',
                lineHeight: 1.3,
              }}>
                {r.title}
              </h4>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '14px',
                color: '#8a8478',
                lineHeight: 1.7,
                margin: '0 0 20px 0',
              }}>
                {r.body}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'rgba(184,149,74,0.15)',
                  border: '1px solid rgba(184,149,74,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '14px',
                  color: '#b8954a',
                  flexShrink: 0,
                }}>
                  {r.name[0]}
                </div>
                <div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: '#f0ebe0', margin: 0, fontWeight: 500 }}>{r.name}</p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#4a4540', margin: 0 }}>Age {r.age}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trust bar */}
      <div style={{ maxWidth: '1200px', margin: '48px auto 0', padding: isMobile ? '0 20px' : '0 40px' }}>
        <div className="reveal" style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '4px',
          padding: isMobile ? '28px 20px' : '32px 48px',
          display: 'grid',
          gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
          gap: isMobile ? '24px' : '32px',
        }}>
          {[
            { stat: '12,000+', label: 'Active Customers' },
            { stat: '4.9/5', label: 'Average Rating' },
            { stat: '87%', label: 'Reorder Rate' },
            { stat: '95%', label: 'Report Energy Improvement' },
          ].map((item) => (
            <div key={item.stat} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: isMobile ? '28px' : '36px',
                fontWeight: 300,
                color: '#b8954a',
                lineHeight: 1,
                marginBottom: '6px',
              }}>
                {item.stat}
              </div>
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '13px',
                color: '#6a6460',
              }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
