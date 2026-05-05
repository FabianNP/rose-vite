import { useState, useEffect, useRef } from "react";
import { FlowerOfLife, GoldLine, SectionLabel } from "../components/Shared";

const pillars = [
  { symbol: "☽", title: "Lunar", desc: "Cada colección nace bajo la energía de la luna. Diseñamos en ciclos, honrando los ritmos del cosmos." },
  { symbol: "⬡", title: "Sagrada Geometría", desc: "La Flor de Vida es nuestra guía. Sus proporciones perfectas se reflejan en cada corte y cada patrón." },
  { symbol: "✦", title: "Intención", desc: "Cada prenda es confeccionada con propósito. Llevamos rituales de gratitud en cada costura." },
];

const testimonials = [
  { name: "Valentina M.", text: "Cada pieza que tengo de Rose tiene una energía especial. Me hacen sentir conectada con algo más profundo.", stars: 5 },
  { name: "Camila R.", text: "La calidad es increíble, pero lo que más me llega es la intención detrás de cada diseño. Pura magia.", stars: 5 },
  { name: "Sofía L.", text: "Compré el tapiz Mandala y transformó completamente la energía de mi hogar. Una obra de arte.", stars: 5 },
];

const featured = [
  { name: "Vestido Luna Llena", category: "ropa", price: "$1,280", tag: "Nuevo", cat: "ropa" },
  { name: "Collar Flor de Vida", category: "accesorios", price: "$420", tag: "Nuevo", cat: "accesorios" },
  { name: "Tapiz Mandala Dorado", category: "hogar", price: "$760", tag: null, cat: "hogar" },
  { name: "Kimono Celestial", category: "ropa", price: "$890", tag: "Bestseller", cat: "ropa" },
];

export default function HomePage({ onNavigate }) {
  const [visible, setVisible] = useState({});

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setVisible(p => ({ ...p, [e.target.id]: true }))),
      { threshold: 0.12 }
    );
    document.querySelectorAll("[data-obs]").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const revealStyle = (id, delay = 0) => ({
    opacity: visible[id] ? 1 : 0,
    transform: visible[id] ? "translateY(0)" : "translateY(32px)",
    transition: `opacity 0.9s ease ${delay}s, transform 0.9s ease ${delay}s`,
  });

  return (
    <div style={{ position: "relative", zIndex: 1 }}>
      {/* HERO */}
      <section style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        textAlign: "center", position: "relative", padding: "120px 40px 80px", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", opacity: 0.05, animation: "rotateSlow 90s linear infinite" }}>
          <FlowerOfLife size={750} color="#c9a96e" />
        </div>
        <div style={{ position: "absolute", top: "15%", left: "10%", width: "350px", height: "350px", borderRadius: "50%", background: "radial-gradient(circle, rgba(100,50,130,0.2) 0%, transparent 70%)", filter: "blur(50px)", animation: "orbFloat 12s ease infinite" }} />
        <div style={{ position: "absolute", bottom: "15%", right: "8%", width: "280px", height: "280px", borderRadius: "50%", background: "radial-gradient(circle, rgba(201,169,110,0.12) 0%, transparent 70%)", filter: "blur(40px)", animation: "orbFloat 15s ease infinite reverse" }} />

        <div style={{ position: "relative", zIndex: 2, animation: "floatUp 1.1s ease both" }}>
          <p style={{ fontFamily: "'Cinzel', serif", fontSize: "10px", letterSpacing: "0.45em", color: "#c9a96e", marginBottom: "28px", animation: "shimmer 3s ease infinite" }}>
            ✦ COLECCIÓN PRIMAVERA 2025 ✦
          </p>
          <h1 style={{ fontSize: "clamp(60px,10vw,100px)", fontWeight: 300, lineHeight: 0.95, letterSpacing: "0.1em", marginBottom: "12px", color: "#f0e6d0", fontStyle: "italic" }}>
            Rose
          </h1>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", margin: "20px 0" }}>
            <div style={{ width: "80px", height: "1px", background: "linear-gradient(90deg,transparent,#c9a96e)" }} />
            <FlowerOfLife size={26} color="#c9a96e" />
            <div style={{ width: "80px", height: "1px", background: "linear-gradient(90deg,#c9a96e,transparent)" }} />
          </div>
          <p style={{ fontSize: "17px", fontWeight: 300, color: "rgba(232,220,200,0.65)", letterSpacing: "0.18em", marginBottom: "14px" }}>
            Ropa · Accesorios · Decoración del Hogar
          </p>
          <p style={{ fontSize: "15px", fontStyle: "italic", color: "rgba(232,220,200,0.45)", maxWidth: "480px", margin: "0 auto 52px", lineHeight: 1.9 }}>
            Donde el universo se viste de forma. Cada pieza, un portal.<br />Cada textura, una vibración ancestral.
          </p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              onClick={() => onNavigate("shop")}
              style={{ fontFamily: "'Cinzel', serif", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: "#0a0608", background: "#c9a96e", border: "none", padding: "15px 38px", cursor: "pointer", transition: "all 0.3s" }}
              onMouseEnter={e => e.target.style.background = "#e0c890"}
              onMouseLeave={e => e.target.style.background = "#c9a96e"}
            >Explorar Colección</button>
            <button
              onClick={() => onNavigate("tarot")}
              style={{ fontFamily: "'Cinzel', serif", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: "#c9a96e", background: "transparent", border: "1px solid rgba(201,169,110,0.45)", padding: "15px 38px", cursor: "pointer", transition: "all 0.3s" }}
              onMouseEnter={e => { e.target.style.background = "rgba(201,169,110,0.08)"; e.target.style.borderColor = "#c9a96e"; }}
              onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.borderColor = "rgba(201,169,110,0.45)"; }}
            >✦ Leer el Tarot</button>
          </div>
        </div>

        <div style={{ position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", opacity: 0.4 }}>
          <span style={{ fontFamily: "'Cinzel', serif", fontSize: "8px", letterSpacing: "0.3em", color: "#c9a96e" }}>DESCUBRE</span>
          <div style={{ width: "1px", height: "40px", background: "linear-gradient(180deg,#c9a96e,transparent)", animation: "floatUp 2s ease infinite" }} />
        </div>
      </section>

      {/* DIVIDER */}
      <div style={{ width: "100%", height: "1px", background: "linear-gradient(90deg,transparent,rgba(201,169,110,0.3),transparent)", margin: "0" }} />

      {/* PILLARS */}
      <section id="pillars" data-obs style={{ padding: "80px 40px", maxWidth: "1100px", margin: "0 auto" }}>
        <div style={revealStyle("pillars")}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <FlowerOfLife size={44} color="#c9a96e" opacity={0.6} />
            <SectionLabel style={{ marginTop: "16px" }}>NUESTRA ESENCIA</SectionLabel>
            <h2 style={{ fontSize: "clamp(28px,4vw,40px)", fontWeight: 300, fontStyle: "italic", color: "#f0e6d0", marginTop: "8px", marginBottom: "20px" }}>El Arte de Vestir el Alma</h2>
            <GoldLine />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "28px" }}>
            {pillars.map((p, i) => (
              <div key={i} style={{ textAlign: "center", padding: "44px 28px", border: "1px solid rgba(201,169,110,0.13)", transition: "border-color 0.4s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(201,169,110,0.4)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(201,169,110,0.13)"}
              >
                <div style={{ fontSize: "30px", marginBottom: "16px" }}>{p.symbol}</div>
                <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: "12px", letterSpacing: "0.2em", color: "#c9a96e", marginBottom: "14px" }}>{p.title.toUpperCase()}</h3>
                <p style={{ fontSize: "14px", lineHeight: 1.95, color: "rgba(232,220,200,0.6)", fontStyle: "italic" }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ width: "100%", height: "1px", background: "linear-gradient(90deg,transparent,rgba(201,169,110,0.3),transparent)" }} />

      {/* FEATURED */}
      <section id="featured" data-obs style={{ padding: "80px 40px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={revealStyle("featured")}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <SectionLabel>SELECCIÓN ESTELAR</SectionLabel>
            <h2 style={{ fontSize: "clamp(28px,4vw,40px)", fontWeight: 300, fontStyle: "italic", color: "#f0e6d0", marginBottom: "20px" }}>Piezas del Cosmos</h2>
            <GoldLine />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "20px" }}>
            {featured.map((item, i) => (
              <div
                key={i}
                onClick={() => onNavigate("shop", item.cat)}
                style={{ border: "1px solid rgba(201,169,110,0.13)", padding: "0 0 24px", cursor: "pointer", transition: "all 0.35s", position: "relative", overflow: "hidden" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(201,169,110,0.5)"; e.currentTarget.style.transform = "translateY(-5px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(201,169,110,0.13)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{ height: "200px", background: "rgba(201,169,110,0.03)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px", borderBottom: "1px solid rgba(201,169,110,0.08)", position: "relative" }}>
                  <div style={{ opacity: 0.12, animation: `rotateSlow ${30 + i * 10}s linear infinite` }}>
                    <FlowerOfLife size={110} color="#c9a96e" />
                  </div>
                  {item.tag && (
                    <span style={{ position: "absolute", top: "12px", right: "12px", fontFamily: "'Cinzel', serif", fontSize: "7px", letterSpacing: "0.2em", color: "#0a0608", background: "#c9a96e", padding: "4px 10px" }}>
                      {item.tag.toUpperCase()}
                    </span>
                  )}
                </div>
                <div style={{ padding: "0 20px" }}>
                  <p style={{ fontFamily: "'Cinzel', serif", fontSize: "8px", letterSpacing: "0.25em", color: "rgba(201,169,110,0.55)", marginBottom: "6px", textTransform: "uppercase" }}>{item.category}</p>
                  <h3 style={{ fontSize: "16px", fontStyle: "italic", color: "#f0e6d0", marginBottom: "10px" }}>{item.name}</h3>
                  <p style={{ fontFamily: "'Cinzel', serif", fontSize: "13px", color: "#c9a96e" }}>{item.price}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "44px" }}>
            <button
              onClick={() => onNavigate("shop")}
              style={{ fontFamily: "'Cinzel', serif", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: "#0a0608", background: "#c9a96e", border: "none", padding: "14px 36px", cursor: "pointer" }}
              onMouseEnter={e => e.target.style.background = "#e0c890"}
              onMouseLeave={e => e.target.style.background = "#c9a96e"}
            >Ver Toda la Colección</button>
          </div>
        </div>
      </section>

      <div style={{ width: "100%", height: "1px", background: "linear-gradient(90deg,transparent,rgba(201,169,110,0.3),transparent)" }} />

      {/* QUOTE */}
      <section style={{ padding: "80px 40px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", opacity: 0.03, animation: "rotateSlow 120s linear infinite" }}>
          <FlowerOfLife size={900} color="#c9a96e" />
        </div>
        <div style={{ position: "relative", zIndex: 2 }}>
          <p style={{ fontFamily: "'Cinzel', serif", fontSize: "10px", letterSpacing: "0.5em", color: "#c9a96e", marginBottom: "24px" }}>✦ ✦ ✦</p>
          <blockquote style={{ fontSize: "clamp(20px,3vw,30px)", fontWeight: 300, fontStyle: "italic", color: "#f0e6d0", maxWidth: "680px", margin: "0 auto", lineHeight: 1.75, letterSpacing: "0.04em" }}>
            "Vístete como si el universo entero<br />te estuviera mirando. Porque lo hace."
          </blockquote>
          <p style={{ marginTop: "24px", fontFamily: "'Cinzel', serif", fontSize: "11px", letterSpacing: "0.25em", color: "rgba(201,169,110,0.55)" }}>— Rose</p>
        </div>
      </section>

      <div style={{ width: "100%", height: "1px", background: "linear-gradient(90deg,transparent,rgba(201,169,110,0.3),transparent)" }} />

      {/* TESTIMONIALS */}
      <section id="testis" data-obs style={{ padding: "80px 40px", maxWidth: "1100px", margin: "0 auto" }}>
        <div style={revealStyle("testis")}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <SectionLabel>TESTIMONIOS</SectionLabel>
            <h2 style={{ fontSize: "clamp(28px,4vw,40px)", fontWeight: 300, fontStyle: "italic", color: "#f0e6d0", marginBottom: "20px" }}>Voces del Cosmos</h2>
            <GoldLine />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "20px" }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{ border: "1px solid rgba(201,169,110,0.12)", padding: "36px 28px", position: "relative" }}>
                <div style={{ position: "absolute", top: "16px", left: "20px", fontSize: "56px", color: "rgba(201,169,110,0.12)", fontFamily: "'Cormorant Garamond',serif", lineHeight: 1 }}>"</div>
                <div style={{ display: "flex", gap: "4px", marginBottom: "18px" }}>
                  {Array.from({ length: t.stars }).map((_, j) => <span key={j} style={{ color: "#c9a96e", fontSize: "11px" }}>✦</span>)}
                </div>
                <p style={{ fontSize: "15px", fontStyle: "italic", lineHeight: 1.9, color: "rgba(232,220,200,0.7)", marginBottom: "20px" }}>{t.text}</p>
                <p style={{ fontFamily: "'Cinzel', serif", fontSize: "10px", letterSpacing: "0.2em", color: "#c9a96e" }}>{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ width: "100%", height: "1px", background: "linear-gradient(90deg,transparent,rgba(201,169,110,0.3),transparent)" }} />

      {/* TAROT CTA */}
      <section id="tarot-cta" data-obs style={{ padding: "80px 40px", textAlign: "center", maxWidth: "700px", margin: "0 auto" }}>
        <div style={revealStyle("tarot-cta")}>
          <FlowerOfLife size={56} color="#c9a96e" opacity={0.5} />
          <SectionLabel style={{ marginTop: "20px" }}>ORÁCULO ROSE</SectionLabel>
          <h2 style={{ fontSize: "clamp(28px,4vw,38px)", fontWeight: 300, fontStyle: "italic", color: "#f0e6d0", marginBottom: "16px" }}>¿Qué dice el cosmos hoy?</h2>
          <GoldLine />
          <p style={{ fontSize: "15px", color: "rgba(232,220,200,0.55)", fontStyle: "italic", lineHeight: 1.9, marginBottom: "36px" }}>
            Recibe una lectura de tres cartas del Tarot y descubre qué mensajes<br />tiene el universo para ti en este momento.
          </p>
          <button
            onClick={() => onNavigate("tarot")}
            style={{ fontFamily: "'Cinzel', serif", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#0a0608", background: "#c9a96e", border: "none", padding: "16px 44px", cursor: "pointer", transition: "all 0.3s" }}
            onMouseEnter={e => e.target.style.background = "#e0c890"}
            onMouseLeave={e => e.target.style.background = "#c9a96e"}
          >✦ Revelar las Cartas</button>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section id="newsletter" data-obs style={{ padding: "80px 40px", textAlign: "center", maxWidth: "580px", margin: "0 auto 60px" }}>
        <div style={revealStyle("newsletter")}>
          <SectionLabel>PORTAL ROSE</SectionLabel>
          <h2 style={{ fontSize: "clamp(26px,3vw,34px)", fontWeight: 300, fontStyle: "italic", color: "#f0e6d0", marginBottom: "16px" }}>Únete al Círculo Estelar</h2>
          <GoldLine />
          <p style={{ fontSize: "14px", color: "rgba(232,220,200,0.55)", fontStyle: "italic", lineHeight: 1.9, marginBottom: "32px" }}>
            Rituales lunares, acceso anticipado a colecciones y secretos del universo.
          </p>
          <div style={{ display: "flex", maxWidth: "460px", margin: "0 auto" }}>
            <input
              placeholder="tu@email.com"
              style={{ flex: 1, background: "rgba(201,169,110,0.06)", border: "1px solid rgba(201,169,110,0.22)", borderRight: "none", color: "#e8dcc8", padding: "13px 16px", fontFamily: "'Cormorant Garamond',serif", fontSize: "15px", outline: "none" }}
            />
            <button style={{ fontFamily: "'Cinzel', serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#0a0608", background: "#c9a96e", border: "none", padding: "13px 22px", cursor: "pointer", whiteSpace: "nowrap" }}>
              Entrar
            </button>
          </div>
          <p style={{ marginTop: "14px", fontSize: "11px", color: "rgba(232,220,200,0.25)", fontStyle: "italic" }}>Sin spam. Solo magia.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(201,169,110,0.15)", padding: "48px 40px 32px", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", marginBottom: "24px" }}>
          <FlowerOfLife size={32} color="#c9a96e" opacity={0.7} />
          <span style={{ fontFamily: "'Cinzel', serif", fontSize: "18px", letterSpacing: "0.35em", color: "#c9a96e" }}>ROSE</span>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: "28px", marginBottom: "24px", flexWrap: "wrap" }}>
          {["Ropa", "Accesorios", "Hogar", "Tarot", "Contacto"].map(l => (
            <span key={l} style={{ fontFamily: "'Cinzel', serif", fontSize: "9px", letterSpacing: "0.2em", color: "rgba(201,169,110,0.5)", cursor: "pointer", textTransform: "uppercase" }}>{l}</span>
          ))}
        </div>
        <div style={{ width: "60px", height: "1px", background: "linear-gradient(90deg,transparent,rgba(201,169,110,0.4),transparent)", margin: "0 auto 18px" }} />
        <p style={{ fontSize: "11px", color: "rgba(232,220,200,0.2)", fontStyle: "italic", letterSpacing: "0.08em" }}>
          © 2025 Rose · Hecho con intención · Todos los derechos reservados
        </p>
      </footer>
    </div>
  );
}
