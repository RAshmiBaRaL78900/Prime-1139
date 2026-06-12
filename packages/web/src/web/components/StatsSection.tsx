import { useEffect, useRef, useState } from "react";
import { useIsMobile } from "../hooks/useIsMobile";

const PRESS = [
  "Men's Journal", "TIME", "Forbes", "Healthline", "WebMD", "Prevention", "Shape", "AARP",
  "Men's Journal", "TIME", "Forbes", "Healthline", "WebMD", "Prevention", "Shape", "AARP",
];

function useCounter(target: number, isVisible: boolean, duration = 1800) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [isVisible, target, duration]);
  return count;
}

export function StatsSection() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const c1 = useCounter(500, visible);
  const c2 = useCounter(97, visible);
  const c3 = useCounter(21, visible);
  const c4 = useCounter(3, visible, 1200);

  return (
    <section ref={ref} style={{ background: "#07060a", paddingTop: "0" }}>
      {/* Marquee strip */}
      <div style={{ borderTop: "1px solid rgba(240,235,224,0.07)", borderBottom: "1px solid rgba(240,235,224,0.07)", padding: "18px 0", overflow: "hidden" }}>
        <div className="marquee-track">
          {PRESS.map((p, i) => (
            <span key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", fontWeight: 400, letterSpacing: "0.2em", textTransform: "uppercase", color: "#8a8478", padding: "0 32px", whiteSpace: "nowrap", borderRight: "1px solid rgba(240,235,224,0.07)" }}>
              {p}
            </span>
          ))}
        </div>
      </div>

      {/* Stats grid */}
      <div style={{
        maxWidth: "1200px", margin: "0 auto",
        padding: isMobile ? "60px 20px" : "100px 40px",
        display: "grid",
        gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
        gap: "1px",
        background: "rgba(240,235,224,0.07)",
        borderRadius: "2px",
      }}>
        {[
          { num: c1, suffix: "K+", label: "Women transformed" },
          { num: c2, suffix: "%", label: "Report more energy in week 1" },
          { num: c3, suffix: " days", label: "Average to feel results" },
          { num: c4, suffix: "rd-party tested", label: "For purity & potency" },
        ].map((stat, i) => (
          <div key={i} style={{
            background: "#07060a",
            padding: isMobile ? "36px 20px" : "56px 40px",
            display: "flex", flexDirection: "column", gap: "10px",
          }}>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: isMobile ? "clamp(32px, 8vw, 48px)" : "clamp(40px, 4vw, 64px)",
              fontWeight: 300, color: "#f0ebe0", lineHeight: 1,
              opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)",
              transition: `opacity 0.8s ease ${i * 0.1}s, transform 0.8s ease ${i * 0.1}s`,
            }}>
              {stat.num}<span style={{ fontSize: "0.45em", color: "#b8954a", marginLeft: "2px" }}>{stat.suffix}</span>
            </div>
            <div style={{ fontSize: "12px", letterSpacing: "0.05em", color: "#8a8478", lineHeight: 1.5, fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
