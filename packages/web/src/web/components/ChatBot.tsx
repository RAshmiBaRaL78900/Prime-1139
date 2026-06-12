import { useState, useRef, useEffect } from "react";

type Message = { id: string; role: "user" | "assistant"; content: string };

const NMN_KB: { keywords: string[]; answer: string }[] = [
  {
    keywords: ["what is nmn", "what's nmn", "nmn mean", "nmn stand"],
    answer:
      "NMN stands for Nicotinamide Mononucleotide — a naturally occurring molecule that boosts NAD+ levels in your body. NAD+ is essential for cellular energy, DNA repair, and healthy aging. Our formula delivers 1000mg per serving, the clinical benchmark.",
  },
  {
    keywords: ["nad", "nad+"],
    answer:
      "NAD+ (Nicotinamide Adenine Dinucleotide) is a coenzyme found in every cell. It powers energy production, repairs DNA, and activates longevity proteins called sirtuins. NAD+ declines ~50% by age 50. NMN is the most direct precursor to restore it.",
  },
  {
    keywords: ["benefit", "help", "do for me", "does it do", "why take", "why use"],
    answer:
      "Prime Ingredients NMN supports: ✦ Sustained all-day energy without caffeine ✦ Sharper mental clarity & focus ✦ Deeper, more restorative sleep ✦ Healthier skin elasticity & glow ✦ Faster muscle recovery ✦ Cellular DNA repair & longevity. Most women 55+ notice a difference within 2–4 weeks.",
  },
  {
    keywords: ["skin", "wrinkle", "glow", "collagen", "complexion", "appearance"],
    answer:
      "NMN supports skin from the inside out. Higher NAD+ activates sirtuins that regulate collagen synthesis and protect skin cells from oxidative damage. Many of our customers 55–70 report firmer, more radiant skin within 3–6 weeks — not a topical fix, but true cellular rejuvenation.",
  },
  {
    keywords: ["energy", "tired", "fatigue", "exhausted", "afternoon slump"],
    answer:
      "Low NAD+ = low cellular energy. NMN directly replenishes NAD+ in your mitochondria — the cell's power plants. Unlike caffeine, this is real metabolic energy that lasts all day without jitters or crashes. Most customers feel a noticeable lift in the first 1–2 weeks.",
  },
  {
    keywords: ["sleep", "rest", "insomnia", "wake up"],
    answer:
      "NAD+ plays a key role in your circadian rhythm. Restoring NAD+ with NMN helps regulate your body's internal clock, leading to deeper sleep cycles and waking up actually refreshed — something many women in their 60s thought was just 'getting old.'",
  },
  {
    keywords: ["memory", "brain", "focus", "cognitive", "mental", "clarity", "fog"],
    answer:
      "NAD+ fuels neurons and supports BDNF (brain-derived neurotrophic factor). Our customers frequently report reduced brain fog, sharper recall, and better focus — especially noticeable in the afternoons when mental energy typically crashes.",
  },
  {
    keywords: ["ingredient", "what's in", "formula", "contain", "composition"],
    answer:
      "Our formula contains: ✦ NMN (β-Nicotinamide Mononucleotide) — 1000mg ✦ BioPerine® (black pepper extract) — 5mg for up to 30% better absorption. That's it. No fillers, no artificial colors, no proprietary blends hiding underdosed ingredients. Pure and transparent.",
  },
  {
    keywords: ["dose", "dosage", "how much", "how many", "serving", "take"],
    answer:
      "Take 2 capsules daily with water, preferably in the morning with or without food. Each serving = 1000mg NMN — the dose used in leading research studies. Consistency is key; benefits compound over weeks.",
  },
  {
    keywords: ["safe", "side effect", "risk", "danger", "safe to take", "harm"],
    answer:
      "NMN is well-tolerated with an excellent safety profile in human clinical trials. Most people experience zero side effects. In rare cases, some report mild nausea if taken on an empty stomach — easily avoided by taking with food. Always consult your doctor if you're on prescription medications.",
  },
  {
    keywords: ["result", "how long", "when will", "how soon", "timeline", "weeks"],
    answer:
      "Everyone's timeline differs, but here's what most customers report: Week 1–2: Better energy & sleep. Week 3–4: Sharper focus, improved mood. Week 6–8: Visible skin improvements, stronger nails/hair. Week 10–12: Full cellular benefits peak. Stick with it — this is long-game health.",
  },
  {
    keywords: ["price", "cost", "how much does", "expensive", "worth", "value"],
    answer:
      "Prime Ingredients NMN is priced to be accessible without cutting corners on quality. Visit tryprimeingredients.com for current pricing, bundles, and any active discounts. Subscribe & Save is available for those committed to long-term use.",
  },
  {
    keywords: ["order", "buy", "purchase", "where can i", "shop", "get it"],
    answer:
      "You can order directly at tryprimeingredients.com — shipped from the US, fast delivery, 30-day satisfaction guarantee. No subscriptions required, though Subscribe & Save gets you a better deal.",
  },
  {
    keywords: ["return", "refund", "guarantee", "money back"],
    answer:
      "We stand behind our product with a 30-day satisfaction guarantee. If you're not happy for any reason, contact us and we'll make it right — no hoops, no hassle.",
  },
  {
    keywords: ["ship", "delivery", "how fast", "when will i get"],
    answer:
      "Orders ship from St. Petersburg, FL. Standard US delivery is 3–5 business days. Expedited options available at checkout on tryprimeingredients.com.",
  },
  {
    keywords: ["woman", "women", "female", "menopause", "hormone", "over 50", "over 60"],
    answer:
      "NMN is especially powerful for women 55+. After menopause, NAD+ drops sharply alongside estrogen — accelerating aging, fatigue, and cognitive decline. Restoring NAD+ with NMN addresses the root cause of many symptoms women are told to 'just accept.' It's not magic — it's biology.",
  },
  {
    keywords: ["compare", "vs", "versus", "difference", "better than", "other brands"],
    answer:
      "What sets Prime Ingredients apart: ✦ Full 1000mg clinical dose (many brands hide at 250–500mg) ✦ BioPerine® for superior absorption ✦ Third-party tested for purity ✦ No proprietary blends — full label transparency ✦ Made in a US FDA-registered, GMP-certified facility.",
  },
  {
    keywords: ["fda", "tested", "certified", "lab", "quality", "purity", "gmp"],
    answer:
      "Prime Ingredients NMN is manufactured in a US FDA-registered, GMP-certified facility and undergoes third-party testing for purity and potency. Every batch is verified before it ships.",
  },
  {
    keywords: ["vegan", "vegetarian", "gluten", "allergen", "capsule"],
    answer:
      "Our capsules are vegetarian-friendly, gluten-free, and free from major allergens. No animal-derived gelatin — clean formulation from the inside out.",
  },
  {
    keywords: ["contact", "support", "customer service", "help", "email", "phone"],
    answer:
      "Reach our team at support@tryprimeingredients.com or visit the contact page at tryprimeingredients.com. We're based in St. Petersburg, FL 33702 and respond within 1 business day.",
  },
];

const FALLBACK =
  "Great question! For the most accurate answer, I'd recommend visiting tryprimeingredients.com or reaching out to our team at support@tryprimeingredients.com. I can help with questions about NMN benefits, ingredients, dosage, results, ordering, or safety.";

function getBotAnswer(input: string): string {
  const q = input.toLowerCase();
  for (const entry of NMN_KB) {
    if (entry.keywords.some((kw) => q.includes(kw))) {
      return entry.answer;
    }
  }
  return FALLBACK;
}

let msgIdCounter = 0;
function newId() {
  return `msg-${++msgIdCounter}-${Date.now()}`;
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi! I'm your NMN wellness guide 👋 Ask me anything about Prime Ingredients NMN — benefits, dosage, ingredients, results, or how to order.",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    }
  }, [messages, open]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    const userMsg: Message = { id: newId(), role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    // Simulate a short "thinking" delay for realism
    setTimeout(() => {
      const answer = getBotAnswer(text);
      const botMsg: Message = { id: newId(), role: "assistant", content: answer };
      setMessages((prev) => [...prev, botMsg]);
      setTyping(false);
    }, 600);
  }

  return (
    <>
      {/* Floating bubble */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          bottom: "28px",
          right: "28px",
          zIndex: 9999,
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #c9a84c, #a07830)",
          border: "none",
          cursor: "pointer",
          boxShadow: "0 4px 24px rgba(201,168,76,0.45)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "transform 0.2s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        aria-label="Open chat"
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </button>

      {/* Chat panel */}
      <div
        style={{
          position: "fixed",
          bottom: "100px",
          right: "28px",
          zIndex: 9998,
          width: "360px",
          maxWidth: "calc(100vw - 40px)",
          background: "#141414",
          border: "1px solid rgba(201,168,76,0.25)",
          borderRadius: "16px",
          boxShadow: "0 16px 48px rgba(0,0,0,0.6)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          transformOrigin: "bottom right",
          transform: open ? "scale(1)" : "scale(0.85)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "all" : "none",
          transition: "transform 0.25s cubic-bezier(0.34,1.56,0.64,1), opacity 0.2s ease",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: "linear-gradient(135deg, #1a1a1a, #111)",
            borderBottom: "1px solid rgba(201,168,76,0.2)",
            padding: "16px 18px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #c9a84c, #a07830)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4l3 3" />
            </svg>
          </div>
          <div>
            <div style={{ color: "#c9a84c", fontWeight: 600, fontSize: "14px", fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.03em" }}>
              NMN Wellness Guide
            </div>
            <div style={{ color: "#6b7280", fontSize: "11px", marginTop: "1px" }}>
              {typing ? "Typing..." : "Online · Ask anything"}
            </div>
          </div>
        </div>

        {/* Messages */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            maxHeight: "340px",
            scrollbarWidth: "thin",
            scrollbarColor: "rgba(201,168,76,0.2) transparent",
          }}
        >
          {messages.map((m) => (
            <div key={m.id} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
              <div
                style={{
                  maxWidth: "82%",
                  padding: "10px 14px",
                  borderRadius: m.role === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
                  background:
                    m.role === "user"
                      ? "linear-gradient(135deg, #c9a84c, #a07830)"
                      : "rgba(255,255,255,0.05)",
                  color: m.role === "user" ? "#0d0d0d" : "#e5e7eb",
                  fontSize: "13px",
                  lineHeight: "1.6",
                  border: m.role === "user" ? "none" : "1px solid rgba(255,255,255,0.08)",
                  whiteSpace: "pre-line",
                }}
              >
                {m.content}
              </div>
            </div>
          ))}

          {typing && (
            <div style={{ display: "flex", justifyContent: "flex-start" }}>
              <div
                style={{
                  padding: "10px 14px",
                  borderRadius: "14px 14px 14px 4px",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  display: "flex",
                  gap: "4px",
                  alignItems: "center",
                }}
              >
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "#c9a84c",
                      animation: `chatPulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested questions */}
        {messages.length === 1 && (
          <div style={{ padding: "0 12px 12px", display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {["What is NMN?", "Benefits for women 60+", "How long for results?", "What's in it?"].map((q) => (
              <button
                key={q}
                onClick={() => {
                  setInput(q);
                  setTimeout(() => {
                    const userMsg: Message = { id: newId(), role: "user", content: q };
                    setMessages((prev) => [...prev, userMsg]);
                    setInput("");
                    setTyping(true);
                    setTimeout(() => {
                      const botMsg: Message = { id: newId(), role: "assistant", content: getBotAnswer(q) };
                      setMessages((prev) => [...prev, botMsg]);
                      setTyping(false);
                    }, 600);
                  }, 0);
                }}
                style={{
                  background: "rgba(201,168,76,0.1)",
                  border: "1px solid rgba(201,168,76,0.3)",
                  borderRadius: "20px",
                  color: "#c9a84c",
                  fontSize: "11px",
                  padding: "5px 11px",
                  cursor: "pointer",
                  fontFamily: "Inter, sans-serif",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.2)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(201,168,76,0.1)")}
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          style={{
            borderTop: "1px solid rgba(255,255,255,0.07)",
            padding: "12px",
            display: "flex",
            gap: "8px",
            background: "#0d0d0d",
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about NMN benefits..."
            style={{
              flex: 1,
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(201,168,76,0.2)",
              borderRadius: "10px",
              padding: "10px 14px",
              color: "#e5e7eb",
              fontSize: "13px",
              outline: "none",
              fontFamily: "Inter, sans-serif",
            }}
            onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.6)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.2)")}
          />
          <button
            type="submit"
            disabled={typing || !input.trim()}
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "10px",
              background: input.trim() && !typing ? "linear-gradient(135deg, #c9a84c, #a07830)" : "rgba(201,168,76,0.2)",
              border: "none",
              cursor: input.trim() && !typing ? "pointer" : "default",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              transition: "background 0.2s ease",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={input.trim() && !typing ? "#0d0d0d" : "#6b7280"} strokeWidth="2.5" strokeLinecap="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </form>

        <div style={{ textAlign: "center", padding: "6px 12px 10px", color: "#4b5563", fontSize: "10px" }}>
          Not medical advice · tryprimeingredients.com
        </div>
      </div>

      <style>{`
        @keyframes chatPulse {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </>
  );
}
