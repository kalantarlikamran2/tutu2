import React, { useState } from "react";
import "./App.css";

const categories = [
  { name: "Tikis", sub: ["Paltar", "Çanta", "Aksesuar"] },
  { name: "Dekor", sub: ["Lampa", "Vaza", "DIY Set"] },
  { name: "Aksesuar", sub: ["Broş", "Qolbaq", "Sırğa"] },
];

const products = [
  { id: 1, name: "Tikiş Çantası", price: "₼50", img: "https://images.unsplash.com/photo-1593032465171-6f4b1f3e41c7?auto=format&fit=crop&w=400&q=80" },
  { id: 2, name: "Dekor Lampa", price: "₼80", img: "https://images.unsplash.com/photo-1586864389174-4de7d0b3d0de?auto=format&fit=crop&w=400&q=80" },
  { id: 3, name: "Aksesuar Broş", price: "₼20", img: "https://images.unsplash.com/photo-1582555061950-bd1e418ce5f1?auto=format&fit=crop&w=400&q=80" },
  { id: 4, name: "DIY Dekor Set", price: "₼35", img: "https://images.unsplash.com/photo-1598300059307-78d2d7d0c1b1?auto=format&fit=crop&w=400&q=80" },
  { id: 5, name: "Tikiş Paltar", price: "₼70", img: "https://images.unsplash.com/photo-1615830534804-8730e6c3f5f4?auto=format&fit=crop&w=400&q=80" },
  { id: 6, name: "Dekor Vaza", price: "₼60", img: "https://images.unsplash.com/photo-1616628187401-d1b71c1b0d56?auto=format&fit=crop&w=400&q=80" },
  { id: 7, name: "Aksesuar Qolbaq", price: "₼25", img: "https://images.unsplash.com/photo-1579666182030-0627da4231e4?auto=format&fit=crop&w=400&q=80" },
  { id: 8, name: "DIY Set", price: "₼40", img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [lang, setLang] = useState("AZ");

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleLang = () =>
    setLang((prev) => (prev === "AZ" ? "ENG" : prev === "ENG" ? "RUS" : "AZ"));

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="left-header">
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            <img
              src={menuOpen ? "https://cdn-icons-png.flaticon.com/512/1828/1828774.png" : "https://cdn-icons-png.flaticon.com/512/1828/1828859.png"}
              alt="menu"
              width="25"
            />
          </button>
          {menuOpen && (
            <div className="menu-bar">
              {categories.map((cat) => (
                <div key={cat.name} className="menu-item">
                  <span>{cat.name}</span>
                  <div className="submenu">
                    {cat.sub.map((sub) => (
                      <div key={sub}>{sub}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="logo">TUTU TIKIS</div>

        <div className="right-header">
          <div className="search-container">
            <button onClick={() => setSearchOpen(!searchOpen)}>
              <img src="https://cdn-icons-png.flaticon.com/512/622/622669.png" alt="search" width="20" />
            </button>
            {searchOpen && (
              <input
                type="text"
                placeholder="Axtar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            )}
          </div>
          <button className="lang-btn" onClick={toggleLang}>
            {lang}
          </button>
        </div>
      </header>

      {/* Product Grid */}
      <main className="products-grid">
        {filteredProducts.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.img} alt={p.name} />
            <div className="product-info">
              <h3>{p.name}</h3>
              <p>{p.price}</p>
            </div>
          </div>
        ))}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-left">
          <h4>About</h4>
          <p>Handmade products and info...</p>
        </div>
        <div className="footer-center">
          <h4>Contact</h4>
          <p>Phone: +994 XX XXX XX XX</p>
          <p>Email: info@tututikis.com</p>
        </div>
        <div className="footer-right">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/124/124010.png" alt="FB" width="25"/></a>
            <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="IG" width="25"/></a>
            <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733635.png" alt="TW" width="25"/></a>
          </div>
        </div>
      </footer>

      {/* WhatsApp Fixed Button */}
      <a
        href="https://wa.me/994XXXXXXXXX"
        target="_blank"
        rel="noreferrer"
        className="whatsapp-btn"
      >
        <img src="https://cdn-icons-png.flaticon.com/512/124/124034.png" alt="WhatsApp" width="30" />
      </a>
    </div>
  );
}

export default App;
