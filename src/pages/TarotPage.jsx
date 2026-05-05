import { useState, useCallback } from "react";
import { FlowerOfLife, GoldLine, SectionLabel } from "../components/Shared";
import { TAROT_CARDS, CARD_POSITIONS } from "../data";

const MOON_PHASES = ["🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘"];

function TarotCardBack({ onClick, isRevealing }) {
  return (
    <div
      onClick={onClick}
      style={{
        width: "180px",
        height: "300px",
        border: "1px solid rgba(201,169,110,0.4)",
        background: "linear-gradient(145deg, #0f0810 0%, #180d1a 50%, #0f0810 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        cursor: onClick ? "pointer" : "default",
        position: "relative",
        overflow: "hidden",
        transition: "all 0.4s",
        animation: isRevealing ? "pulse 0.6s ease" : "none",
      }}
      onMouseEnter={e => onClick && (e.currentTarget.style.borderColor = "rgba(201,169,110,0.8)")}
      onMouseLeave={e => onClick && (e.currentTarget.style.borderColor = "rgba(201,169,110,0.4)")}
    >
      {/* Corner decorations */}
      {[[8,8],[8,"auto"],[" auto",8],["auto","auto"]].map((_, i) => (
        <div key={i} style={{
          position: "absolute",
          top: i < 2 ? "8px" : "auto",
          bottom: i >= 2 ? "8px" : "auto",
          left: i % 2 === 0 ? "8px" : "auto",
          right: i % 2 === 1 ? "8px" : "auto",
          width: "16px", height: "16px",
          border: "1px solid rgba(201,169,110,0.3)",
        }} />
      ))}

      <div style={{ animation: "rotateSlow 20s linear infinite", opacity: 0.3 }}>
        <FlowerOfLife size={100} color="#c9a96e" />
      </div>
      <div style={{ position: "absolute", bottom: "0", left: "0", right: "0", height: "60px", background: "linear-gradient(180deg, transparent, rgba(201,169,110,0.06))" }} />

      {onClick && (
        <p style={{ position: "absolute", bottom: "18px", fontFamily: "'Cinzel',serif", fontSize: "7px", letterSpacing: "0.3em", color: "rgba(201,169,110,0.6)", textTransform: "uppercase" }}>
          Revelar
        </p>
      )}

      {/* Stars scattered */}
      {["✦", "·", "✦", "·", "✦"].map((s, i) => (
        <span key={i} style={{
          position: "absolute",
          top: `${15 + i * 16}%`,
          left: i % 2 === 0 ? "14px" : "auto",
          right: i % 2 === 1 ? "14px" : "auto",
          color: "rgba(201,169,110,0.25)",
          fontSize: s === "✦" ? "8px" : "4px",
          animation: `shimmer ${2 + i * 0.5}s ease infinite`,
        }}>{s}</span>
      ))}
    </div>
  );
}

function TarotCardFront({ card, position, isReversed, delay = 0 }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "16px",
        animation: `fadeSlideIn 0.7s ease ${delay}s both`,
      }}
    >
      {/* Position label */}
      <div style={{ textAlign: "center" }}>
        <p style={{ fontFamily: "'Cinzel',serif", fontSize: "9px", letterSpacing: "0.35em", color: "rgba(201,169,110,0.6)", textTransform: "uppercase" }}>
          {position.icon} {position.name}
        </p>
        <p style={{ fontSize: "11px", fontStyle: "italic", color: "rgba(232,220,200,0.35)", marginTop: "3px" }}>{position.desc}</p>
      </div>

      {/* Card */}
      <div
        onClick={() => setExpanded(!expanded)}
        style={{
          width: "180px",
          height: "300px",
          border: "1px solid rgba(201,169,110,0.45)",
          background: "linear-gradient(145deg, #120a15 0%, #1e1025 50%, #120a15 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 16px",
          cursor: "pointer",
          position: "relative",
          overflow: "hidden",
          transform: isReversed ? "rotate(180deg)" : "rotate(0deg)",
          transition: "box-shadow 0.3s",
          boxShadow: expanded ? "0 0 30px rgba(201,169,110,0.15)" : "none",
        }}
        onMouseEnter={e => e.currentTarget.style.boxShadow = "0 0 20px rgba(201,169,110,0.12)"}
        onMouseLeave={e => e.currentTarget.style.boxShadow = expanded ? "0 0 30px rgba(201,169,110,0.15)" : "none"}
      >
        {/* Background glow */}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 30%, rgba(100,60,130,0.2) 0%, transparent 70%)" }} />

        {/* Arcana badge */}
        <div style={{ fontFamily: "'Cinzel',serif", fontSize: "7px", letterSpacing: "0.2em", color: "rgba(201,169,110,0.6)", border: "1px solid rgba(201,169,110,0.2)", padding: "3px 10px", textTransform: "uppercase", position: "relative" }}>
          {card.arcana} · {card.number}
        </div>

        {/* Emoji / symbol */}
        <div style={{ fontSize: "42px", position: "relative", filter: "drop-shadow(0 0 8px rgba(201,169,110,0.3))" }}>
          {card.emoji}
        </div>

        {/* Name */}
        <div style={{ textAlign: "center", position: "relative" }}>
          <p style={{ fontFamily: "'Cinzel',serif", fontSize: "11px", letterSpacing: "0.15em", color: "#c9a96e", textTransform: "uppercase" }}>{card.name}</p>
          {isReversed && <p style={{ fontSize: "8px", color: "rgba(232,220,200,0.3)", fontStyle: "italic", marginTop: "4px" }}>Invertida</p>}
        </div>

        {/* Corner dots */}
        {[["6px","6px"],["6px","auto"],["auto","6px"],["auto","auto"]].map(([t, b], i) => (
          <div key={i} style={{ position: "absolute", top: t !== "auto" ? t : "auto", bottom: b !== "auto" ? b : "auto", left: i % 2 === 0 ? "6px" : "auto", right: i % 2 === 1 ? "6px" : "auto", width: "4px", height: "4px", borderRadius: "50%", background: "rgba(201,169,110,0.3)" }} />
        ))}
      </div>

      {/* Reading */}
      <div style={{ width: "180px", textAlign: "center" }}>
        <p style={{ fontSize: "12px", fontStyle: "italic", color: "rgba(232,220,200,0.55)", lineHeight: 1.7 }}>
          {isReversed ? card.reversed : card.meaning}
        </p>
        <button
          onClick={() => setExpanded(!expanded)}
          style={{ marginTop: "8px", background: "none", border: "none", fontFamily: "'Cinzel',serif", fontSize: "7px", letterSpacing: "0.2em", color: "rgba(201,169,110,0.5)", cursor: "pointer", textTransform: "uppercase" }}
        >{expanded ? "▲ Cerrar" : "▼ Más"}</button>
      </div>

      {/* Expanded detail */}
      {expanded && (
        <div style={{ width: "180px", padding: "16px", border: "1px solid rgba(201,169,110,0.15)", background: "rgba(201,169,110,0.03)", animation: "fadeSlideIn 0.3s ease" }}>
          <p style={{ fontFamily: "'Cinzel',serif", fontSize: "8px", letterSpacing: "0.2em", color: "rgba(201,169,110,0.6)", marginBottom: "8px" }}>
            {isReversed ? "INVERTIDA" : "AL DERECHO"}
          </p>
          <p style={{ fontSize: "12px", fontStyle: "italic", color: "rgba(232,220,200,0.6)", lineHeight: 1.75 }}>
            {isReversed ? card.reversed : card.meaning}
          </p>
          {isReversed && (
            <>
              <div style={{ height: "1px", background: "rgba(201,169,110,0.15)", margin: "10px 0" }} />
              <p style={{ fontFamily: "'Cinzel',serif", fontSize: "8px", color: "rgba(201,169,110,0.5)", marginBottom: "6px" }}>AL DERECHO</p>
              <p style={{ fontSize: "12px", fontStyle: "italic", color: "rgba(232,220,200,0.4)", lineHeight: 1.75 }}>{card.meaning}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function getThreeUniqueCards() {
  const shuffled = [...TAROT_CARDS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3).map(card => ({
    card,
    isReversed: Math.random() > 0.65,
  }));
}

export default function TarotPage() {
  const [phase, setPhase] = useState("intro"); // intro | dealing | revealed | reading
  const [drawn, setDrawn] = useState([]);
  const [revealedCount, setRevealedCount] = useState(0);
  const [moonPhase] = useState(() => MOON_PHASES[Math.floor(Math.random() * MOON_PHASES.length)]);
  const [intention, setIntention] = useState("");

  const handleDraw = useCallback(() => {
    const cards = getThreeUniqueCards();
    setDrawn(cards);
    setRevealedCount(0);
    setPhase("dealing");
    setTimeout(() => setPhase("revealed"), 600);
  }, []);

  const handleRevealCard = (idx) => {
    if (idx === revealedCount) {
      setRevealedCount(prev => {
        const next = prev + 1;
        if (next === 3) setTimeout(() => setPhase("reading"), 400);
        return next;
      });
    }
  };

  const handleReset = () => {
    setPhase("intro");
    setDrawn([]);
    setRevealedCount(0);
    setIntention("");
  };

  return (
    <div style={{ position: "relative", zIndex: 1, paddingTop: "64px", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ textAlign: "center", padding: "60px 40px 48px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", opacity: 0.04, animation: "rotateSlowReverse 100s linear infinite" }}>
          <FlowerOfLife size={600} color="#c9a96e" />
        </div>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", opacity: 0.025, animation: "rotateSlow 70s linear infinite" }}>
          <FlowerOfLife size={400} color="#c9a96e" />
        </div>
        <div style={{ position: "relative", zIndex: 2 }}>
          <p style={{ fontSize: "32px", marginBottom: "8px" }}>{moonPhase}</p>
          <SectionLabel>ORÁCULO ROSE</SectionLabel>
          <h1 style={{ fontSize: "clamp(36px,6vw,64px)", fontWeight: 300, fontStyle: "italic", color: "#f0e6d0", marginBottom: "16px" }}>El Tarot Estelar</h1>
          <GoldLine />
          <p style={{ fontSize: "15px", fontStyle: "italic", color: "rgba(232,220,200,0.5)", maxWidth: "520px", margin: "0 auto", lineHeight: 1.9 }}>
            Las cartas son un espejo del alma. Respira, centra tu energía<br />y deja que el universo hable a través de los arquetipos.
          </p>
        </div>
      </div>

      {/* INTRO */}
      {phase === "intro" && (
        <div style={{ maxWidth: "640px", margin: "0 auto", padding: "0 40px 80px", animation: "fadeSlideIn 0.6s ease" }}>
          <div style={{ border: "1px solid rgba(201,169,110,0.18)", padding: "40px", marginBottom: "32px", textAlign: "center" }}>
            <div style={{ animation: "rotateSlow 25s linear infinite", marginBottom: "24px", display: "inline-block" }}>
              <FlowerOfLife size={64} color="#c9a96e" opacity={0.6} />
            </div>
            <h2 style={{ fontSize: "22px", fontStyle: "italic", color: "#f0e6d0", marginBottom: "16px" }}>Antes de Revelar...</h2>
            <p style={{ fontSize: "14px", fontStyle: "italic", color: "rgba(232,220,200,0.55)", lineHeight: 1.9, marginBottom: "28px" }}>
              Escribe una intención o pregunta en tu mente. Las cartas responden a la energía con la que se invocan. Puedes escribirla aquí si lo deseas.
            </p>
            <textarea
              value={intention}
              onChange={e => setIntention(e.target.value)}
              placeholder="Mi intención para esta lectura es..."
              rows={3}
              style={{
                width: "100%", background: "rgba(201,169,110,0.05)", border: "1px solid rgba(201,169,110,0.2)",
                color: "#e8dcc8", padding: "14px 16px", fontFamily: "'Cormorant Garamond',serif",
                fontSize: "15px", fontStyle: "italic", outline: "none", resize: "none", marginBottom: "24px",
              }}
            />
            <p style={{ fontSize: "13px", color: "rgba(232,220,200,0.35)", fontStyle: "italic", marginBottom: "28px" }}>
              Se revelarán tres cartas: Pasado · Presente · Futuro
            </p>
            <button
              onClick={handleDraw}
              style={{
                fontFamily: "'Cinzel',serif", fontSize: "11px", letterSpacing: "0.3em",
                textTransform: "uppercase", color: "#0a0608", background: "#c9a96e",
                border: "none", padding: "16px 44px", cursor: "pointer", transition: "all 0.3s",
              }}
              onMouseEnter={e => e.target.style.background = "#e0c890"}
              onMouseLeave={e => e.target.style.background = "#c9a96e"}
            >✦ Invocar las Cartas</button>
          </div>

          {/* Info cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "12px" }}>
            {CARD_POSITIONS.map((p, i) => (
              <div key={i} style={{ border: "1px solid rgba(201,169,110,0.1)", padding: "20px 14px", textAlign: "center" }}>
                <p style={{ fontSize: "20px", marginBottom: "8px" }}>{p.icon}</p>
                <p style={{ fontFamily: "'Cinzel',serif", fontSize: "10px", letterSpacing: "0.15em", color: "#c9a96e", marginBottom: "6px" }}>{p.name}</p>
                <p style={{ fontSize: "12px", fontStyle: "italic", color: "rgba(232,220,200,0.4)" }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* REVEALED: tap to flip cards */}
      {phase === "revealed" && (
        <div style={{ textAlign: "center", padding: "0 40px 80px", animation: "fadeSlideIn 0.5s ease" }}>
          <p style={{ fontFamily: "'Cinzel',serif", fontSize: "10px", letterSpacing: "0.35em", color: "rgba(201,169,110,0.6)", marginBottom: "40px" }}>
            ✦ TOCA CADA CARTA PARA REVELARLA · DE IZQUIERDA A DERECHA ✦
          </p>
          <div style={{ display: "flex", gap: "32px", justifyContent: "center", flexWrap: "wrap", alignItems: "flex-start" }}>
            {CARD_POSITIONS.map((pos, idx) => (
              <div key={idx} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
                <div style={{ textAlign: "center" }}>
                  <p style={{ fontFamily: "'Cinzel',serif", fontSize: "9px", letterSpacing: "0.3em", color: idx < revealedCount ? "#c9a96e" : "rgba(201,169,110,0.35)", textTransform: "uppercase" }}>
                    {pos.icon} {pos.name}
                  </p>
                  <p style={{ fontSize: "11px", fontStyle: "italic", color: "rgba(232,220,200,0.3)", marginTop: "3px" }}>{pos.desc}</p>
                </div>
                {idx < revealedCount ? (
                  <div style={{ animation: "fadeSlideIn 0.5s ease" }}>
                    <div style={{
                      width: "180px", height: "300px",
                      border: "1px solid rgba(201,169,110,0.45)",
                      background: "linear-gradient(145deg, #120a15 0%, #1e1025 50%, #120a15 100%)",
                      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between",
                      padding: "20px 16px",
                      transform: drawn[idx].isReversed ? "rotate(180deg)" : "none",
                    }}>
                      <div style={{ fontFamily: "'Cinzel',serif", fontSize: "7px", letterSpacing: "0.2em", color: "rgba(201,169,110,0.6)", border: "1px solid rgba(201,169,110,0.2)", padding: "3px 10px" }}>
                        {drawn[idx].card.arcana} · {drawn[idx].card.number}
                      </div>
                      <div style={{ fontSize: "42px", filter: "drop-shadow(0 0 8px rgba(201,169,110,0.3))" }}>{drawn[idx].card.emoji}</div>
                      <p style={{ fontFamily: "'Cinzel',serif", fontSize: "11px", letterSpacing: "0.15em", color: "#c9a96e", textTransform: "uppercase", textAlign: "center" }}>{drawn[idx].card.name}</p>
                    </div>
                  </div>
                ) : (
                  <TarotCardBack
                    onClick={idx === revealedCount ? () => handleRevealCard(idx) : null}
                    isRevealing={idx === revealedCount}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FULL READING */}
      {phase === "reading" && (
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 40px 80px" }}>
          {intention && (
            <div style={{ textAlign: "center", marginBottom: "48px", padding: "20px", border: "1px solid rgba(201,169,110,0.1)", background: "rgba(201,169,110,0.03)" }}>
              <p style={{ fontFamily: "'Cinzel',serif", fontSize: "8px", letterSpacing: "0.3em", color: "rgba(201,169,110,0.5)", marginBottom: "8px" }}>TU INTENCIÓN</p>
              <p style={{ fontSize: "16px", fontStyle: "italic", color: "rgba(232,220,200,0.65)" }}>"{intention}"</p>
            </div>
          )}

          <div style={{ display: "flex", gap: "40px", justifyContent: "center", flexWrap: "wrap", alignItems: "flex-start", marginBottom: "60px" }}>
            {drawn.map(({ card, isReversed }, idx) => (
              <TarotCardFront key={idx} card={card} position={CARD_POSITIONS[idx]} isReversed={isReversed} delay={idx * 0.15} />
            ))}
          </div>

          {/* Combined reading */}
          <div style={{ border: "1px solid rgba(201,169,110,0.18)", padding: "40px", textAlign: "center", background: "rgba(201,169,110,0.02)", marginBottom: "40px" }}>
            <FlowerOfLife size={36} color="#c9a96e" opacity={0.5} />
            <h3 style={{ fontFamily: "'Cinzel',serif", fontSize: "12px", letterSpacing: "0.25em", color: "#c9a96e", margin: "16px 0 12px", textTransform: "uppercase" }}>Síntesis de la Lectura</h3>
            <div style={{ height: "1px", background: "linear-gradient(90deg,transparent,rgba(201,169,110,0.3),transparent)", marginBottom: "20px" }} />
            <p style={{ fontSize: "15px", fontStyle: "italic", color: "rgba(232,220,200,0.6)", lineHeight: 1.95, maxWidth: "600px", margin: "0 auto" }}>
              {`Tu camino va de `}
              <span style={{ color: "#c9a96e" }}>{drawn[0]?.card.name}</span>
              {` hacia `}
              <span style={{ color: "#c9a96e" }}>{drawn[2]?.card.name}</span>
              {`, con `}
              <span style={{ color: "#c9a96e" }}>{drawn[1]?.card.name}</span>
              {` como el faro de tu momento presente. El universo te habla con claridad: confía en el proceso que ya está en movimiento.`}
            </p>
          </div>

          <div style={{ textAlign: "center", display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              onClick={handleReset}
              style={{ fontFamily: "'Cinzel',serif", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: "#0a0608", background: "#c9a96e", border: "none", padding: "14px 36px", cursor: "pointer" }}
              onMouseEnter={e => e.target.style.background = "#e0c890"}
              onMouseLeave={e => e.target.style.background = "#c9a96e"}
            >✦ Nueva Lectura</button>
          </div>
        </div>
      )}

      {/* Info section */}
      {phase === "intro" && (
        <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 40px 80px" }}>
          <div style={{ height: "1px", background: "linear-gradient(90deg,transparent,rgba(201,169,110,0.2),transparent)", margin: "0 0 48px" }} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "20px" }}>
            {[
              { icon: "🌕", title: "22 Arcanos Mayores", desc: "El mazo contiene los 22 arquetipos universales del Tarot, desde El Loco hasta El Mundo." },
              { icon: "🔮", title: "Cartas Invertidas", desc: "Algunas cartas pueden aparecer invertidas, añadiendo matices y sombras a su mensaje." },
              { icon: "✦", title: "Lectura de 3 Cartas", desc: "Pasado, Presente y Futuro se revelan en secuencia para ofrecerte una visión completa." },
            ].map((info, i) => (
              <div key={i} style={{ border: "1px solid rgba(201,169,110,0.1)", padding: "28px 24px", textAlign: "center" }}>
                <p style={{ fontSize: "28px", marginBottom: "12px" }}>{info.icon}</p>
                <p style={{ fontFamily: "'Cinzel',serif", fontSize: "11px", letterSpacing: "0.15em", color: "#c9a96e", marginBottom: "10px" }}>{info.title}</p>
                <p style={{ fontSize: "13px", fontStyle: "italic", color: "rgba(232,220,200,0.5)", lineHeight: 1.75 }}>{info.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
