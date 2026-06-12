import { useReveal } from '../hooks/useReveal';
import { useIsMobile } from '../hooks/useIsMobile';

const steps = [
  { num: '01', title: 'NAD+ Declines With Age', body: 'By age 60, your NAD+ levels have dropped by up to 50%. This decline drives fatigue, brain fog, and slowed recovery — it\'s not in your head, it\'s in your biology.' },
  { num: '02', title: 'NMN Restores the Pathway', body: 'NMN (Nicotinamide Mononucleotide) is the most direct precursor to NAD+. Your cells convert it immediately — no complicated pathways, no guesswork.' },
  { num: '03', title: 'Feel the Difference', body: 'With 1,000mg daily and BioPerine® for 30% better absorption, most women report sharper energy, clearer thinking, and a visible glow within 2–4 weeks.' },
];

export function HowItWorks() {
  const ref = useReveal();
  const isMobile = useIsMobile();

  return (
    <section style={{ background: '#f2ede3', padding: isMobile ? '72px 0' : '120px 0', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'rgba(0,0,0,0.08)' }} />

      <div ref={ref} style={{ maxWidth: '1200px', margin: '0 auto', padding: isMobile ? '0 20px' : '0 40px' }}>
        <div className="reveal" style={{ marginBottom: isMobile ? '48px' : '80px' }}>
          <span className="section-label" style={{ color: '#b8954a', marginBottom: '20px', display: 'block' }}>The Science</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: isMobile ? 'clamp(32px, 9vw, 48px)' : 'clamp(40px, 5vw, 72px)', fontWeight: 300, color: '#1a1710', lineHeight: 1.1, maxWidth: '600px', margin: '0 0 16px 0' }}>
            Why your energy
            <br /><em style={{ fontStyle: 'italic' }}>disappeared</em> — and
            <br />how to get it back
          </h2>
          <p style={{ color: '#5a5448', fontSize: isMobile ? '15px' : '18px', maxWidth: '480px', lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif" }}>
            It starts with one molecule. Here's exactly what's happening inside your body.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {steps.map((step, i) => (
            <div key={step.num} className={`reveal reveal-delay-${i + 1}`}
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '60px 1px 1fr' : '120px 1px 1fr',
                gap: isMobile ? '0 20px' : '0 48px',
                alignItems: 'flex-start',
                padding: isMobile ? '36px 0' : '56px 0',
                borderBottom: i < steps.length - 1 ? '1px solid rgba(0,0,0,0.1)' : 'none',
              }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: isMobile ? '48px' : '72px', fontWeight: 300, color: 'rgba(184,149,74,0.25)', lineHeight: 1, letterSpacing: '-0.02em' }}>{step.num}</div>
              <div style={{ background: 'rgba(0,0,0,0.12)', width: '1px', alignSelf: 'stretch', margin: '6px 0' }} />
              <div style={{ paddingLeft: '8px' }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: isMobile ? '22px' : '32px', fontWeight: 400, color: '#1a1710', margin: '0 0 12px 0', lineHeight: 1.2 }}>{step.title}</h3>
                <p style={{ color: '#5a5448', fontSize: isMobile ? '15px' : '17px', lineHeight: 1.75, fontFamily: "'DM Sans', sans-serif", maxWidth: '560px', margin: 0 }}>{step.body}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA strip */}
        <div className="reveal reveal-delay-3" style={{
          marginTop: '48px', padding: isMobile ? '32px 24px' : '48px 56px',
          background: '#1a1710', borderRadius: '4px',
          display: 'flex', alignItems: isMobile ? 'flex-start' : 'center',
          justifyContent: 'space-between', gap: '24px',
          flexDirection: isMobile ? 'column' : 'row',
        }}>
          <div>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: isMobile ? '22px' : '28px', fontWeight: 300, color: '#f2ede3', margin: '0 0 8px 0' }}>Ready to restore your NAD+?</p>
            <p style={{ color: '#8a8478', fontSize: '15px', fontFamily: "'DM Sans', sans-serif", margin: 0 }}>Join 12,000+ women already feeling the difference</p>
          </div>
          <a href="#buy" className="btn-gold" style={{ flexShrink: 0, whiteSpace: 'nowrap' }}>Start Today →</a>
        </div>
      </div>
    </section>
  );
}
