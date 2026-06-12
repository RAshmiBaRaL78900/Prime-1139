import { useState, useEffect } from "react";
import { useIsMobile } from "../hooks/useIsMobile";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = ["Benefits", "Ingredients", "Science", "Reviews", "FAQ"];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: "background 0.4s ease, border-color 0.4s ease",
        background: scrolled ? "rgba(7,6,10,0.92)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(240,235,224,0.07)" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: isMobile ? "0 20px" : "0 40px",
          height: isMobile ? "60px" : "72px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <a
          href="#"
          style={{
            display: "flex",
            flexDirection: "column",
            textDecoration: "none",
            gap: "0px",
          }}
        >
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: isMobile ? "15px" : "17px",
              fontWeight: 400,
              letterSpacing: "0.08em",
              color: "#f0ebe0",
              lineHeight: 1.1,
            }}
          >
            PRIME
          </span>
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "8px",
              fontWeight: 500,
              letterSpacing: "0.35em",
              color: "#b8954a",
              textTransform: "uppercase",
            }}
          >
            INGREDIENTS
          </span>
        </a>

        {/* Nav links — desktop only */}
        {!isMobile && (
          <div style={{ display: "flex", gap: "40px", alignItems: "center" }}>
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "12px",
                  fontWeight: 400,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#8a8478",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#f0ebe0")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#8a8478")}
              >
                {link}
              </a>
            ))}
          </div>
        )}

        {/* CTA */}
        <a
          href="https://tryprimeingredients.com/products/nmn"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
          style={{
            padding: isMobile ? "8px 14px" : "10px 24px",
            fontSize: isMobile ? "10px" : "11px",
          }}
        >
          Shop Now
        </a>
      </div>
    </nav>
  );
}
