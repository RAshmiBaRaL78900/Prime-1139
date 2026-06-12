import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { useIsMobile } from '../hooks/useIsMobile';

const faqs = [
  {
    q: 'Why 1,000mg? Most brands use 250–500mg.',
    a: 'Research from Washington University (2021) used 250mg to show benefits in sedentary women — but at that dose, only a fraction reaches cells effectively. Clinical observations of active supplementers show 1,000mg daily produces the most consistent, noticeable results. We don\'t underdose to cut costs.',
  },
  {
    q: 'How long before I notice a difference?',
    a: 'Most women in our community notice improved sleep quality within 7–10 days. Sustained energy and mental clarity typically emerge around weeks 2–3. Skin and recovery improvements are most commonly reported at 45–60 days. We recommend a 90-day commitment for the full picture.',
  },
  {
    q: 'Is NMN safe for women over 55?',
    a: 'NMN has been studied specifically in postmenopausal women with an excellent safety profile. It\'s a naturally occurring compound found in trace amounts in foods like edamame and broccoli. No adverse effects have been found in studies up to 1,250mg daily. As always, consult your physician if you\'re on medications.',
  },
  {
    q: 'What is BioPerine® and why does it matter?',
    a: 'BioPerine® is a patented black pepper extract standardized to 95% piperine. It\'s clinically shown to enhance the bioavailability of nutrients by up to 30% by increasing intestinal absorption and slowing metabolism of certain compounds. Without it, a meaningful percentage of your NMN passes through unabsorbed.',
  },
  {
    q: 'Can I take it with my other supplements or medications?',
    a: 'NMN is generally compatible with most supplements. BioPerine® can slightly increase absorption of some medications — if you take blood thinners, blood pressure medications, or diabetes medications, check with your doctor first. Most women take NMN alongside their existing regimen without issue.',
  },
  {
    q: 'What if it doesn\'t work for me?',
    a: 'We offer a 90-day money-back guarantee. No complicated process — if you\'re not satisfied within 90 days of purchase, contact us and we\'ll refund your order. We\'re confident in the product, but we believe you should be too before committing.',
  },
  {
    q: 'When should I take it?',
    a: 'Most of our customers take NMN in the morning with breakfast. Some prefer taking it with their morning coffee. Consistency matters more than exact timing — find a routine that works and stick to it. Take with food if you have a sensitive stomach.',
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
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
      <div ref={ref} style={{ maxWidth: '900px', margin: '0 auto', padding: isMobile ? '0 20px' : '0 40px' }}>
        {/* Header */}
        <div className="reveal" style={{ marginBottom: isMobile ? '40px' : '64px' }}>
          <span className="section-label" style={{ color: '#b8954a', display: 'block', marginBottom: '20px' }}>
            Questions
          </span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: isMobile ? '34px' : 'clamp(36px, 4.5vw, 60px)',
            fontWeight: 300,
            color: '#f0ebe0',
            lineHeight: 1.1,
            margin: 0,
          }}>
            Everything you need
            <br />
            to know, <em style={{ fontStyle: 'italic' }}>answered</em>
          </h2>
        </div>

        {/* Accordion */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={i === 0 ? 'reveal' : `reveal reveal-delay-${Math.min(i, 3)}`}
              style={{
                borderTop: '1px solid rgba(255,255,255,0.07)',
                borderBottom: i === faqs.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none',
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: isMobile ? '20px 0' : '28px 0',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  gap: '16px',
                }}
              >
                <span style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: isMobile ? '17px' : '20px',
                  fontWeight: 400,
                  color: open === i ? '#f0ebe0' : '#8a8478',
                  lineHeight: 1.3,
                  transition: 'color 0.2s ease',
                }}>
                  {faq.q}
                </span>
                <span style={{
                  flexShrink: 0,
                  width: '28px',
                  height: '28px',
                  border: `1px solid ${open === i ? 'rgba(184,149,74,0.5)' : 'rgba(255,255,255,0.1)'}`,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: open === i ? '#b8954a' : '#4a4540',
                  fontSize: '18px',
                  transition: 'all 0.2s ease',
                  transform: open === i ? 'rotate(45deg)' : 'none',
                }}>
                  +
                </span>
              </button>

              {open === i && (
                <div style={{ paddingBottom: isMobile ? '20px' : '28px' }}>
                  <p style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: isMobile ? '15px' : '16px',
                    color: '#6a6460',
                    lineHeight: 1.8,
                    margin: 0,
                    maxWidth: '720px',
                  }}>
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still have questions */}
        <div className="reveal reveal-delay-2" style={{ marginTop: '56px', textAlign: 'center' }}>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '15px',
            color: '#4a4540',
            margin: '0 0 16px 0',
          }}>
            Still have questions?
          </p>
          <a
            href="mailto:support@tryprimeingredients.com"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '14px',
              color: '#b8954a',
              textDecoration: 'none',
              borderBottom: '1px solid rgba(184,149,74,0.3)',
              paddingBottom: '2px',
            }}
          >
            support@tryprimeingredients.com
          </a>
        </div>
      </div>
    </section>
  );
}
