import { useState, useEffect } from "react";
import { FlowerOfLife, GoldLine, SectionLabel } from "../components/Shared";
import { PRODUCTS } from "../data";

const CATEGORIES = [
  { key: "all", label: "Todo", icon: "✦" },
  { key: "ropa", label: "Ropa", icon: "☽" },
  { key: "accesorios", label: "Accesorios", icon: "⬡" },
  { key: "hogar", label: "Hogar", icon: "◎" },
];

const SORT_OPTIONS = [
  { key: "default", label: "Destacados" },
  { key: "price-asc", label: "Precio: Menor a Mayor" },
  { key: "price-desc", label: "Precio: Mayor a Menor" },
  { key: "name", label: "Nombre A-Z" },
];

const TAG_COLORS = {
  "Nuevo": { bg: "rgba(201,169,110,0.15)", color: "#c9a96e" },
  "Bestseller": { bg: "rgba(150,100,180,0.18)", color: "#c9aaee" },
  "Edición Limitada": { bg: "rgba(180,60,80,0.18)", color: "#e89aaa" },
};

function ProductCard({ product, onAddCart }) {
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
    onAddCart(product);
  };

  const tagStyle = product.tag ? TAG_COLORS[product.tag] || TAG_COLORS["Nuevo"] : null;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `1px solid ${hovered ? "rgba(201,169,110,0.5)" : "rgba(201,169,110,0.13)"}`,
        background: hovered ? "rgba(201,169,110,0.02)" : "transparent",
        transition: "all 0.35s",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        animation: "fadeSlideIn 0.5s ease both",
      }}
    >
      {/* Image area */}
      <div style={{ height: "220px", background: "rgba(201,169,110,0.03)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", borderBottom: "1px solid rgba(201,169,110,0.08)", overflow: "hidden" }}>
        <div style={{ opacity: hovered ? 0.2 : 0.1, transition: "opacity 0.4s", animation: `rotateSlow ${25 + product.id * 3}s linear infinite` }}>
          <FlowerOfLife size={130} color="#c9a96e" />
        </div>
        {product.tag && (
          <span style={{ position: "absolute", top: "12px", left: "12px", fontFamily: "'Cinzel',serif", fontSize: "7px", letterSpacing: "0.15em", padding: "4px 10px", background: tagStyle.bg, color: tagStyle.color, border: `1px solid ${tagStyle.color}33` }}>
            {product.tag.toUpperCase()}
          </span>
        )}
        <div style={{ position: "absolute", bottom: "12px", right: "12px", opacity: hovered ? 1 : 0, transition: "opacity 0.3s" }}>
          <FlowerOfLife size={20} color="#c9a96e" opacity={0.5} />
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: "20px 20px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
        <p style={{ fontFamily: "'Cinzel',serif", fontSize: "7px", letterSpacing: "0.25em", color: "rgba(201,169,110,0.5)", marginBottom: "6px", textTransform: "uppercase" }}>
          {product.category}
        </p>
        <h3 style={{ fontSize: "17px", fontStyle: "italic", color: "#f0e6d0", marginBottom: "8px", lineHeight: 1.3 }}>{product.name}</h3>
        <p style={{ fontSize: "13px", color: "rgba(232,220,200,0.5)", lineHeight: 1.75, marginBottom: "16px", fontStyle: "italic", flex: 1 }}>{product.desc}</p>
        <div style={{ fontSize: "12px", color: "rgba(232,220,200,0.4)", marginBottom: "16px" }}>
          <span style={{ marginRight: "12px" }}>🪨 {product.material}</span>
          <span>🎨 {product.color}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "'Cinzel',serif", fontSize: "15px", color: "#c9a96e" }}>
            ${product.price.toLocaleString()}
          </span>
          <button
            onClick={handleAdd}
            style={{
              fontFamily: "'Cinzel',serif", fontSize: "8px", letterSpacing: "0.18em",
              textTransform: "uppercase", padding: "9px 18px", cursor: "pointer",
              transition: "all 0.3s",
              background: added ? "#c9a96e" : "transparent",
              color: added ? "#0a0608" : "#c9a96e",
              border: "1px solid rgba(201,169,110,0.45)",
            }}
          >{added ? "✦ Añadido" : "Añadir"}</button>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage({ initialCategory = "all" }) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState("default");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [cartAnim, setCartAnim] = useState(false);

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  const handleAddCart = (product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setCartAnim(true);
    setTimeout(() => setCartAnim(false), 600);
  };

  const filtered = PRODUCTS
    .filter(p => activeCategory === "all" || p.category === activeCategory)
    .filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return 0;
    });

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div style={{ position: "relative", zIndex: 1, paddingTop: "64px" }}>
      {/* HEADER */}
      <div style={{ textAlign: "center", padding: "60px 40px 40px", position: "relative" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", opacity: 0.04, animation: "rotateSlow 80s linear infinite" }}>
          <FlowerOfLife size={500} color="#c9a96e" />
        </div>
        <div style={{ position: "relative", zIndex: 2 }}>
          <SectionLabel>UNIVERSO ROSE</SectionLabel>
          <h1 style={{ fontSize: "clamp(36px,6vw,60px)", fontWeight: 300, fontStyle: "italic", color: "#f0e6d0", marginBottom: "16px" }}>Colección Estelar</h1>
          <GoldLine />
          <p style={{ fontSize: "15px", fontStyle: "italic", color: "rgba(232,220,200,0.5)", maxWidth: "480px", margin: "0 auto" }}>
            Cada pieza, un portal hacia la versión más luminosa de ti misma.
          </p>
        </div>
      </div>

      {/* CONTROLS */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 40px 32px" }}>
        {/* Category tabs */}
        <div style={{ display: "flex", gap: "0", borderBottom: "1px solid rgba(201,169,110,0.15)", marginBottom: "28px", overflowX: "auto" }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              style={{
                fontFamily: "'Cinzel',serif", fontSize: "10px", letterSpacing: "0.2em",
                textTransform: "uppercase", background: "none", border: "none",
                padding: "14px 28px", cursor: "pointer", whiteSpace: "nowrap",
                color: activeCategory === cat.key ? "#c9a96e" : "rgba(232,220,200,0.4)",
                borderBottom: activeCategory === cat.key ? "2px solid #c9a96e" : "2px solid transparent",
                marginBottom: "-1px", transition: "all 0.3s",
              }}
            >{cat.icon} {cat.label}</button>
          ))}
          <div style={{ flex: 1 }} />
          <span style={{ fontFamily: "'Cinzel',serif", fontSize: "9px", letterSpacing: "0.15em", color: "rgba(201,169,110,0.4)", padding: "14px 0", alignSelf: "center" }}>
            {filtered.length} PIEZAS
          </span>
        </div>

        {/* Search & Sort row */}
        <div style={{ display: "flex", gap: "16px", marginBottom: "36px", flexWrap: "wrap" }}>
          <div style={{ position: "relative", flex: 1, minWidth: "200px" }}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Buscar piezas..."
              style={{
                width: "100%", background: "rgba(201,169,110,0.05)", border: "1px solid rgba(201,169,110,0.2)",
                color: "#e8dcc8", padding: "11px 16px 11px 40px", fontFamily: "'Cormorant Garamond',serif",
                fontSize: "15px", outline: "none",
              }}
            />
            <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "rgba(201,169,110,0.5)", fontSize: "14px" }}>✦</span>
          </div>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            style={{
              background: "rgba(201,169,110,0.05)", border: "1px solid rgba(201,169,110,0.2)",
              color: "#c9a96e", padding: "11px 16px", fontFamily: "'Cinzel',serif", fontSize: "10px",
              letterSpacing: "0.1em", outline: "none", cursor: "pointer",
            }}
          >
            {SORT_OPTIONS.map(s => <option key={s.key} value={s.key} style={{ background: "#1a0e15" }}>{s.label}</option>)}
          </select>

          {/* Cart button */}
          <button
            onClick={() => setShowCart(!showCart)}
            style={{
              fontFamily: "'Cinzel',serif", fontSize: "10px", letterSpacing: "0.15em",
              textTransform: "uppercase", color: "#0a0608", background: "#c9a96e",
              border: "none", padding: "11px 22px", cursor: "pointer", position: "relative",
              animation: cartAnim ? "pulse 0.5s ease" : "none",
            }}
          >
            Canasta {totalItems > 0 && `(${totalItems})`}
          </button>
        </div>

        {/* Cart panel */}
        {showCart && (
          <div style={{
            border: "1px solid rgba(201,169,110,0.3)", padding: "28px", marginBottom: "32px",
            background: "rgba(10,6,8,0.9)", animation: "fadeSlideIn 0.3s ease",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h3 style={{ fontFamily: "'Cinzel',serif", fontSize: "13px", letterSpacing: "0.2em", color: "#c9a96e" }}>CANASTA ESTELAR</h3>
              <button onClick={() => setShowCart(false)} style={{ background: "none", border: "none", color: "rgba(232,220,200,0.4)", cursor: "pointer", fontSize: "18px" }}>×</button>
            </div>
            {cart.length === 0 ? (
              <p style={{ fontStyle: "italic", color: "rgba(232,220,200,0.4)", textAlign: "center", padding: "20px 0" }}>Tu canasta está vacía, el cosmos espera...</p>
            ) : (
              <>
                {cart.map(item => (
                  <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(201,169,110,0.1)" }}>
                    <div>
                      <p style={{ fontStyle: "italic", fontSize: "15px", color: "#f0e6d0" }}>{item.name}</p>
                      <p style={{ fontSize: "12px", color: "rgba(232,220,200,0.4)", fontFamily: "'Cinzel',serif" }}>
                        {item.qty} × ${item.price.toLocaleString()}
                      </p>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span style={{ fontFamily: "'Cinzel',serif", fontSize: "13px", color: "#c9a96e" }}>
                        ${(item.price * item.qty).toLocaleString()}
                      </span>
                      <button
                        onClick={() => setCart(prev => prev.filter(i => i.id !== item.id))}
                        style={{ background: "none", border: "none", color: "rgba(232,220,200,0.3)", cursor: "pointer", fontSize: "14px" }}
                      >×</button>
                    </div>
                  </div>
                ))}
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px", paddingTop: "16px", borderTop: "1px solid rgba(201,169,110,0.2)" }}>
                  <span style={{ fontFamily: "'Cinzel',serif", fontSize: "12px", color: "#c9a96e", letterSpacing: "0.15em" }}>TOTAL</span>
                  <span style={{ fontFamily: "'Cinzel',serif", fontSize: "16px", color: "#c9a96e" }}>${totalPrice.toLocaleString()}</span>
                </div>
                <button style={{ marginTop: "16px", width: "100%", fontFamily: "'Cinzel',serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#0a0608", background: "#c9a96e", border: "none", padding: "14px", cursor: "pointer" }}>
                  Completar Ritual de Compra
                </button>
              </>
            )}
          </div>
        )}

        {/* Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 20px", color: "rgba(232,220,200,0.35)", fontStyle: "italic" }}>
            <FlowerOfLife size={60} color="#c9a96e" opacity={0.3} />
            <p style={{ marginTop: "20px", fontSize: "16px" }}>El cosmos no encontró piezas con esa búsqueda...</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: "20px" }}>
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} onAddCart={handleAddCart} />
            ))}
          </div>
        )}
      </div>

      {/* Footer simple */}
      <div style={{ textAlign: "center", padding: "60px 40px 40px", borderTop: "1px solid rgba(201,169,110,0.1)", marginTop: "60px" }}>
        <FlowerOfLife size={28} color="#c9a96e" opacity={0.4} />
        <p style={{ marginTop: "12px", fontFamily: "'Cinzel',serif", fontSize: "9px", letterSpacing: "0.3em", color: "rgba(201,169,110,0.3)" }}>✦ HECHO CON INTENCIÓN ✦</p>
      </div>
    </div>
  );
}
