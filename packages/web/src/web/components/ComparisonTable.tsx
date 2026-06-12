import { useReveal } from '../hooks/useReveal';
import { useIsMobile } from '../hooks/useIsMobile';

const rows = [
  { feature: 'NMN Dose', prime: '1,000mg', generic: '250–500mg', others: '100–300mg' },
  { feature: 'BioPerine® (Enhanced Absorption)', prime: '✓ 5mg', generic: '✗ None', others: '✗ None' },
  { feature: 'Third-Party Tested', prime: '✓ Every Batch', generic: 'Varies', others: '✗ Rarely' },
  { feature: 'GMP Certified Facility', prime: '✓ FDA-Registered', generic: 'Sometimes', others: '✗ Unknown' },
  { feature: 'Fillers & Binders', prime: '✗ Zero', generic: '✓ Multiple', others: '✓ Multiple' },
  { feature: 'Money-Back Guarantee', prime: '✓ 90 Days', generic: '30 Days', others: '✗ None' },
  { feature: 'Price Per 1,000mg', prime: '$1.33', generic: '$2.40–$4.00', others: '$3.00–$6.00' },
];

export function ComparisonTable() {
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

      <div ref={ref} style={{ maxWidth: '1100px', margin: '0 auto', padding: isMobile ? '0 16px' : '0 40px' }}>
        {/* Header */}
        <div className="reveal" style={{ marginBottom: isMobile ? '40px' : '64px', textAlign: 'center' }}>
          <span
            className="section-label"
            style={{ color: '#b8954a', display: 'block', marginBottom: '20px' }}
          >
            The Comparison
          </span>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: isMobile ? '34px' : 'clamp(36px, 4.5vw, 60px)',
              fontWeight: 300,
              color: '#1a1710',
              lineHeight: 1.1,
              margin: '0 auto 16px',
              maxWidth: '540px',
            }}
          >
            Why settle for
            <br />
            <em style={{ fontStyle: 'italic' }}>half a dose?</em>
          </h2>
          <p style={{
            color: '#5a5448',
            fontSize: '17px',
            fontFamily: "'DM Sans', sans-serif",
            maxWidth: '400px',
            margin: '0 auto',
            lineHeight: 1.6,
          }}>
            Most brands underdose to cut costs. We don't.
          </p>
        </div>

        {/* Table */}
        <div className="reveal reveal-delay-1" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: isMobile ? 'unset' : '600px' }}>
            <thead>
              <tr>
                <th style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: isMobile ? '11px' : '12px',
                  fontWeight: 500,
                  color: '#8a8478',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  padding: isMobile ? '12px 10px' : '16px 24px',
                  textAlign: 'left',
                  borderBottom: '2px solid rgba(0,0,0,0.1)',
                }}>
                  Feature
                </th>
                <th style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: isMobile ? '10px' : '12px',
                  fontWeight: 600,
                  color: '#f2ede3',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: isMobile ? '12px 10px' : '16px 24px',
                  textAlign: 'center',
                  background: '#1a1710',
                  borderBottom: '2px solid #b8954a',
                  borderRadius: '4px 4px 0 0',
                  whiteSpace: isMobile ? 'normal' : 'nowrap',
                }}>
                  {isMobile ? 'Prime' : 'Prime Ingredients'}
                </th>
                <th style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: isMobile ? '10px' : '12px',
                  fontWeight: 500,
                  color: '#8a8478',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: isMobile ? '12px 10px' : '16px 24px',
                  textAlign: 'center',
                  borderBottom: '2px solid rgba(0,0,0,0.1)',
                  whiteSpace: isMobile ? 'normal' : 'nowrap',
                }}>
                  {isMobile ? 'Big Brand' : 'Big Brand NMN'}
                </th>
                {/* Amazon Generic — hide on mobile */}
                {!isMobile && (
                  <th style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '12px',
                    fontWeight: 500,
                    color: '#8a8478',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    padding: '16px 24px',
                    textAlign: 'center',
                    borderBottom: '2px solid rgba(0,0,0,0.1)',
                  }}>
                    Amazon Generic
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.feature}>
                  <td style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: isMobile ? '13px' : '15px',
                    color: '#1a1710',
                    padding: isMobile ? '12px 10px' : '20px 24px',
                    borderBottom: i < rows.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none',
                    fontWeight: 500,
                  }}>
                    {row.feature}
                  </td>
                  <td style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: isMobile ? '13px' : '15px',
                    color: row.prime.startsWith('✓') ? '#2d5a27' : row.prime.startsWith('✗') ? '#8a4030' : '#1a1710',
                    padding: isMobile ? '12px 10px' : '20px 24px',
                    textAlign: 'center',
                    fontWeight: 600,
                    background: i % 2 === 0 ? 'rgba(26,23,16,0.04)' : 'rgba(26,23,16,0.02)',
                    borderBottom: i < rows.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none',
                  }}>
                    {row.prime}
                  </td>
                  <td style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: isMobile ? '13px' : '14px',
                    color: '#8a8478',
                    padding: isMobile ? '12px 10px' : '20px 24px',
                    textAlign: 'center',
                    borderBottom: i < rows.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none',
                  }}>
                    {row.generic}
                  </td>
                  {!isMobile && (
                    <td style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '14px',
                      color: '#8a8478',
                      padding: '20px 24px',
                      textAlign: 'center',
                      borderBottom: i < rows.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none',
                    }}>
                      {row.others}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* CTA under table */}
        <div className="reveal reveal-delay-2" style={{ textAlign: 'center', marginTop: '48px' }}>
          <a href="#buy" className="btn-gold">
            Get Prime Ingredients NMN →
          </a>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '13px',
            color: '#8a8478',
            marginTop: '16px',
          }}>
            90-day money-back guarantee. No questions asked.
          </p>
        </div>
      </div>
    </section>
  );
}
