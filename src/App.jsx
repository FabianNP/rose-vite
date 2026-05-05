import { useState } from "react";
import { Navbar, StarField } from "./components/Shared";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import TarotPage from "./pages/TarotPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [shopCategory, setShopCategory] = useState("all");

  const handleNavigate = (page, category) => {
    if (page === "shop" && category) setShopCategory(category);
    else if (page === "shop") setShopCategory("all");
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0608", position: "relative" }}>
      <StarField count={90} />
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      {currentPage === "home" && <HomePage onNavigate={handleNavigate} />}
      {currentPage === "shop" && <ShopPage initialCategory={shopCategory} />}
      {currentPage === "tarot" && <TarotPage />}
    </div>
  );
}
