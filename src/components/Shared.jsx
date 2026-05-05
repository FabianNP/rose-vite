import { useState, useEffect } from "react";

export const FlowerOfLife = ({ size = 80, color = "#c9a96e", opacity = 1, animate = false }) => {
  const r = size / 6;
  const cx = size / 2;
  const cy = size / 2;
  const centers = [
    [cx, cy],
    [cx + r * 2, cy],
    [cx - r * 2, cy],
    [cx + r, cy - r * Math.sqrt(3)],
    [cx - r, cy - r * Math.sqrt(3)],
    [cx + r, cy + r * Math.sqrt(3)],
    [cx - r, cy + r * Math.sqrt(3)],
  ];
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ opacity, animation: animate ? "rotateSlow 60s linear infinite" : "none", flexShrink: 0 }}
    >
      <defs>
        <clipPath id={`fol-clip-${size}-${color.replace("#","")}`}>
          <circle cx={cx} cy={cy} r={size / 2 - 1} />
        </clipPath>
      </defs>
      <g clipPath={`url(#fol-clip-${size}-${color.replace("#","")})`}>
        {centers.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={r * 2} fill="none" stroke={color} strokeWidth="0.8" />
        ))}
      </g>
      <circle cx={cx} cy={cy} r={size / 2 - 1} fill="none" stroke={color} strokeWidth="1" />
    </svg>
  );
};

export const StarField = ({ count = 80 }) => {
  const stars = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 1.8 + 0.4,
    delay: Math.random() * 5,
    dur: 2 + Math.random() * 4,
  }));
  return (
    <svg style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 }}>
      {stars.map((s) => (
        <circle key={s.id} cx={`${s.x}%`} cy={`${s.y}%`} r={s.size} fill="rgba(201,169,110,0.55)">
          <animate attributeName="opacity" values="0.1;0.9;0.1" dur={`${s.dur}s`} begin={`${s.delay}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </svg>
  );
};

export const GoldLine = ({ style = {} }) => (
  <div style={{ width: "60px", height: "1px", background: "linear-gradient(90deg, transparent, #c9a96e, transparent)", margin: "0 auto 1.5rem", ...style }} />
);

export const SectionLabel = ({ children }) => (
  <p style={{ fontFamily: "'Cinzel', serif", fontSize: "10px", letterSpacing: "0.45em", color: "#c9a96e", marginBottom: "12px" }}>{children}</p>
);

export const Navbar = ({ currentPage, onNavigate }) => {
  const [scrollY, setScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const alpha = Math.min(scrollY / 150, 1);
  const links = [
    { label: "Inicio", page: "home" },
    { label: "Ropa", page: "shop", cat: "ropa" },
    { label: "Accesorios", page: "shop", cat: "accesorios" },
    { label: "Hogar", page: "shop", cat: "hogar" },
    { label: "Tarot", page: "tarot" },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, width: "100%", zIndex: 1000,
      background: `rgba(10,6,8,${Math.max(alpha, 0.85)})`,
      borderBottom: `1px solid rgba(201,169,110,${alpha * 0.25})`,
      backdropFilter: "blur(14px)",
      transition: "all 0.4s",
      padding: "0 32px", display: "flex", alignItems: "center",
      justifyContent: "space-between", height: "64px",
    }}>
      <button
        onClick={() => onNavigate("home")}
        style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "10px" }}
      >
        <FlowerOfLife size={30} color="#c9a96e" />
        <span style={{ fontFamily: "'Cinzel', serif", fontSize: "17px", letterSpacing: "0.35em", color: "#c9a96e" }}>ROSE</span>
      </button>

      <div style={{ display: "flex", gap: "28px", alignItems: "center" }}>
        {links.map((l) => (
          <button
            key={l.label}
            onClick={() => onNavigate(l.page, l.cat)}
            style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "'Cinzel', serif", fontSize: "10px", letterSpacing: "0.2em",
              color: currentPage === l.page ? "#c9a96e" : "rgba(232,220,200,0.5)",
              textTransform: "uppercase", transition: "color 0.3s",
              borderBottom: currentPage === l.page ? "1px solid rgba(201,169,110,0.5)" : "1px solid transparent",
              paddingBottom: "2px",
            }}
          >{l.label}</button>
        ))}
      </div>

      <button
        onClick={() => onNavigate("shop")}
        style={{
          fontFamily: "'Cinzel', serif", fontSize: "9px", letterSpacing: "0.2em",
          textTransform: "uppercase", color: "#c9a96e", background: "transparent",
          border: "1px solid rgba(201,169,110,0.4)", padding: "8px 18px", cursor: "pointer",
          transition: "all 0.3s",
        }}
        onMouseEnter={e => { e.target.style.background = "rgba(201,169,110,0.08)"; e.target.style.borderColor = "#c9a96e"; }}
        onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.borderColor = "rgba(201,169,110,0.4)"; }}
      >Tienda</button>
    </nav>
  );
};
