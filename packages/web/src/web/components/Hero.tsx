import { useEffect, useState } from "react";
import { useIsMobile } from "../hooks/useIsMobile";

export function Hero() {
  const [visible, setVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const isMobile = useIsMobile();

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const onMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [isMobile]);

  const px = mousePos.x * 14 - 7;
  const py = mousePos.y * 10 - 5;

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: "#07060a",
      }}
    >
      {/* Background grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `linear-gradient(rgba(240,235,224,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(240,235,224,0.025) 1px, transparent 1px)`,
        backgroundSize: "80px 80px",
        maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)",
      }} />

      {/* Glow orb */}
      {!isMobile && (
        <div style={{
          position: "absolute", right: "15%", top: "50%",
          transform: `translate(calc(50% + ${px}px), calc(-50% + ${py}px))`,
          width: "600px", height: "600px",
          background: "radial-gradient(circle, rgba(140,90,180,0.14) 0%, rgba(184,149,74,0.06) 40%, transparent 70%)",
          pointerEvents: "none", transition: "transform 0.8s ease",
        }} />
      )}

      {/* DESKTOP: absolute right-side product */}
      {!isMobile && (
        <div style={{
          position: "absolute", right: 0, top: 0, bottom: 0, width: "52%",
          display: "flex", alignItems: "center", justifyContent: "center",
          opacity: visible ? 1 : 0,
          transform: visible ? "none" : "translateX(40px)",
          transition: "opacity 1.2s ease 0.4s, transform 1.2s cubic-bezier(0.22,1,0.36,1) 0.4s",
        }}>
          <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "absolute", width: "420px", height: "420px", borderRadius: "50%", border: "1px solid rgba(184,149,74,0.10)", animation: "float 8s ease-in-out infinite" }} />
            <div style={{ position: "absolute", width: "320px", height: "320px", borderRadius: "50%", border: "1px solid rgba(140,90,180,0.15)", animation: "float 8s ease-in-out infinite reverse" }} />
            <div style={{ position: "relative", zIndex: 2, transform: `translateX(${px * 0.5}px) translateY(${py * 0.5}px)`, transition: "transform 0.6s ease" }}>
              <img src="/product-bottle.png" alt="Prime Ingredients NMN 1000mg"
                style={{ width: "300px", height: "300px", objectFit: "contain",
                  filter: "drop-shadow(0 32px 80px rgba(100,60,160,0.4)) drop-shadow(0 8px 24px rgba(0,0,0,0.6))" }} />
              <div style={{ position: "absolute", top: "30px", right: "-90px", background: "rgba(14,13,18,0.92)", border: "1px solid rgba(240,235,224,0.1)", borderRadius: "12px", padding: "12px 16px", backdropFilter: "blur(20px)", animation: "float 7s ease-in-out 1s infinite" }}>
                <div style={{ fontSize: "18px", fontWeight: 600, color: "#f0ebe0", fontFamily: "'Playfair Display', serif" }}>1,000<span style={{ fontSize: "11px", color: "#b8954a", marginLeft: "2px" }}>mg</span></div>
                <div style={{ fontSize: "9px", letterSpacing: "0.2em", color: "#8a8478", textTransform: "uppercase", marginTop: "2px" }}>Pure NMN</div>
              </div>
              <div style={{ position: "absolute", bottom: "60px", left: "-100px", background: "rgba(14,13,18,0.92)", border: "1px solid rgba(240,235,224,0.1)", borderRadius: "12px", padding: "12px 16px", backdropFilter: "blur(20px)", animation: "float 9s ease-in-out 2s infinite reverse" }}>
                <div style={{ color: "#b8954a", fontSize: "14px" }}>★★★★★</div>
                <div style={{ fontSize: "9px", letterSpacing: "0.15em", color: "#8a8478", textTransform: "uppercase", marginTop: "3px" }}>500K+ Customers</div>
              </div>
              <div style={{ position: "absolute", bottom: "160px", right: "-80px", background: "rgba(184,149,74,0.08)", border: "1px solid rgba(184,149,74,0.25)", borderRadius: "10px", padding: "10px 14px", backdropFilter: "blur(12px)", animation: "float 11s ease-in-out 0.5s infinite" }}>
                <div style={{ fontSize: "10px", color: "#b8954a", letterSpacing: "0.1em", fontFamily: "'DM Sans', sans-serif" }}>cGMP · 3rd Party Tested</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div style={{
        position: "relative", zIndex: 10,
        maxWidth: "1200px", margin: "0 auto",
        padding: isMobile ? "0 20px" : "0 40px",
        width: "100%",
        paddingTop: isMobile ? "100px" : "100px",
        paddingBottom: isMobile ? "60px" : "80px",
      }}>
        <div style={{ maxWidth: isMobile ? "100%" : "560px" }}>
          {/* Label */}
          <div style={{
            opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(16px)",
            transition: "opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s",
            marginBottom: "28px", display: "flex", alignItems: "center", gap: "12px",
          }}>
            <div style={{ width: "24px", height: "1px", background: "#b8954a" }} />
            <span className="section-label">Cellular Longevity · Est. 2024</span>
          </div>

          {/* MOBILE: product image between label and headline */}
          {isMobile && (
            <div style={{
              display: "flex", justifyContent: "center", marginBottom: "32px",
              opacity: visible ? 1 : 0, transition: "opacity 1s ease 0.3s",
            }}>
              <div style={{ position: "relative" }}>
                <img src="/product-bottle.png" alt="Prime Ingredients NMN 1000mg"
                  style={{ width: "220px", height: "220px", objectFit: "contain",
                    filter: "drop-shadow(0 20px 60px rgba(100,60,160,0.5)) drop-shadow(0 4px 16px rgba(0,0,0,0.5))",
                    animation: "float 6s ease-in-out infinite" }} />
                <div style={{ position: "absolute", top: "10px", right: "-10px", background: "rgba(14,13,18,0.92)", border: "1px solid rgba(240,235,224,0.1)", borderRadius: "10px", padding: "8px 12px", backdropFilter: "blur(20px)" }}>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: "#f0ebe0", fontFamily: "'Playfair Display', serif" }}>1,000<span style={{ fontSize: "9px", color: "#b8954a", marginLeft: "1px" }}>mg</span></div>
                  <div style={{ fontSize: "8px", letterSpacing: "0.15em", color: "#8a8478", textTransform: "uppercase", marginTop: "2px" }}>Pure NMN</div>
                </div>
                <div style={{ position: "absolute", bottom: "20px", left: "-10px", background: "rgba(14,13,18,0.92)", border: "1px solid rgba(240,235,224,0.1)", borderRadius: "10px", padding: "8px 12px", backdropFilter: "blur(20px)" }}>
                  <div style={{ color: "#b8954a", fontSize: "11px" }}>★★★★★</div>
                  <div style={{ fontSize: "8px", letterSpacing: "0.1em", color: "#8a8478", textTransform: "uppercase", marginTop: "2px" }}>500K+ Customers</div>
                </div>
              </div>
            </div>
          )}

          {/* Headline */}
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: isMobile ? "clamp(44px, 12vw, 60px)" : "clamp(52px, 6.5vw, 88px)",
            fontWeight: 300, lineHeight: 1.05, letterSpacing: "-0.02em", color: "#f0ebe0",
            marginBottom: "24px",
            opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(24px)",
            transition: "opacity 0.9s ease 0.2s, transform 0.9s cubic-bezier(0.22,1,0.36,1) 0.2s",
          }}>
            Age Better.
            <br />
            <em style={{ fontStyle: "italic", color: "rgba(240,235,224,0.5)" }}>Feel</em>
            <span style={{ color: "#f0ebe0" }}> Younger.</span>
          </h1>

          {/* Subhead */}
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: isMobile ? "15px" : "17px",
            fontWeight: 300, lineHeight: 1.75, color: "#8a8478",
            maxWidth: "420px", marginBottom: "40px",
            opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)",
            transition: "opacity 0.9s ease 0.35s, transform 0.9s ease 0.35s",
          }}>
            1,000mg pharmaceutical-grade NMN — Ultimate 10-in-1 formula
            that restores NAD+ levels, powers cellular energy, supports
            skin radiance, and turns back your biological clock.
          </p>

          {/* CTAs */}
          <div style={{
            display: "flex", gap: "16px", alignItems: "center",
            flexDirection: isMobile ? "column" : "row",
            opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)",
            transition: "opacity 0.9s ease 0.5s, transform 0.9s ease 0.5s",
          }}>
            <a href="https://tryprimeingredients.com/products/nmn" target="_blank" rel="noopener noreferrer"
              className="btn-gold pulse-ring"
              style={{ letterSpacing: "0.15em", width: isMobile ? "100%" : "auto", justifyContent: "center" }}>
              Shop Now — $49
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <span style={{ fontSize: "12px", color: "#8a8478", letterSpacing: "0.05em", textAlign: isMobile ? "center" : "left" }}>
              30-day money-back guarantee
            </span>
          </div>

          {/* Trust row */}
          <div style={{
            marginTop: "48px", paddingTop: "32px",
            borderTop: "1px solid rgba(240,235,224,0.07)",
            display: "flex", gap: isMobile ? "24px" : "40px",
            opacity: visible ? 1 : 0, transition: "opacity 1s ease 0.7s",
          }}>
            {[
              { val: "99%", label: "Pure NMN" },
              { val: "10-in-1", label: "Formula" },
              { val: "500K+", label: "Customers" },
            ].map((item) => (
              <div key={item.val}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: isMobile ? "22px" : "28px", fontWeight: 300, color: "#f0ebe0", lineHeight: 1 }}>{item.val}</div>
                <div style={{ fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#8a8478", marginTop: "6px" }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "120px", background: "linear-gradient(to bottom, transparent, #07060a)", pointerEvents: "none" }} />
    </section>
  );
}
