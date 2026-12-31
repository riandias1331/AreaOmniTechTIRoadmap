import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import './Main.css';

const CATEGORIES = ['iPhone', 'TV', 'Samsung', 'PC', 'Notebook', 'Xbox', 'PlayStation'];

const MOCK_PRODUCTS = [
  { id: 1, name: 'iPhone 15 Pro', price: 8999.99, oldPrice: 9999.99, image: 'https://via.placeholder.com/600x600?text=iPhone+15+Pro', rating: 4.9, description: 'Titanium, câmera 48MP, A17 Pro. O smartphone mais avançado da Apple.', category: 'iPhone', badge: 'Novo' },
  { id: 2, name: 'iPhone 14', price: 5999.99, oldPrice: 6999.99, image: 'https://via.placeholder.com/600x600?text=iPhone+14', rating: 4.7, description: 'A15 Bionic, tela 6.1" OLED, bateria de longa duração.', category: 'iPhone' },
  { id: 3, name: 'Smart TV 65" 4K', price: 4299.99, oldPrice: 4999.99, image: 'https://via.placeholder.com/600x600?text=Smart+TV+65', rating: 4.6, description: '4K UHD, HDR10+, 120Hz, Dolby Atmos.', category: 'TV', badge: '-14%' },
  { id: 4, name: 'Smart TV 55" QLED', price: 3299.99, image: 'https://via.placeholder.com/600x600?text=Smart+TV+55', rating: 4.4, description: 'QLED, Dolby Atmos, Tizen, 4K.', category: 'TV' },
  { id: 5, name: 'Galaxy S24 Ultra', price: 7499.99, oldPrice: 8499.99, image: 'https://via.placeholder.com/600x600?text=Galaxy+S24', rating: 4.8, description: 'Snapdragon 8 Gen 3, S-Pen, câmera 200MP.', category: 'Samsung', badge: 'Top' },
  { id: 6, name: 'Galaxy A55', price: 2299.99, image: 'https://via.placeholder.com/600x600?text=Galaxy+A55', rating: 4.3, description: 'Exynos 1480, 120Hz AMOLED, 5G.', category: 'Samsung' },
  { id: 7, name: 'PC Gamer RTX 4070', price: 8499.99, oldPrice: 9499.99, image: 'https://via.placeholder.com/600x600?text=PC+Gamer', rating: 4.7, description: 'i7-13700F, 32GB RAM, SSD 1TB, RTX 4070.', category: 'PC', badge: 'Gamer' },
  { id: 8, name: 'PC Office i5', price: 3499.99, image: 'https://via.placeholder.com/600x600?text=PC+Office', rating: 4.2, description: 'i5-12400, 16GB, SSD 512GB, ideal para trabalho.', category: 'PC' },
  { id: 9, name: 'Notebook Dell XPS 15', price: 9999.99, oldPrice: 11499.99, image: 'https://via.placeholder.com/600x600?text=Dell+XPS+15', rating: 4.8, description: 'i7, 16GB, OLED 3.5K, acabamento premium.', category: 'Notebook', badge: 'Premium' },
  { id: 10, name: 'Notebook Acer Aspire 5', price: 3299.99, image: 'https://via.placeholder.com/600x600?text=Acer+Aspire+5', rating: 4.1, description: 'Ryzen 5, 8GB, SSD 256GB, custo-benefício.', category: 'Notebook' },
  { id: 11, name: 'Xbox Series X', price: 4499.99, oldPrice: 4999.99, image: 'https://via.placeholder.com/600x600?text=Xbox+Series+X', rating: 4.9, description: '4K 120fps, SSD 1TB, Quick Resume.', category: 'Xbox', badge: 'Novo' },
  { id: 12, name: 'Xbox Series S', price: 2799.99, image: 'https://via.placeholder.com/600x600?text=Xbox+Series+S', rating: 4.5, description: '1440p 120fps, SSD 512GB, compacto.', category: 'Xbox' },
  { id: 13, name: 'PlayStation 5 Slim', price: 4299.99, oldPrice: 4799.99, image: 'https://via.placeholder.com/600x600?text=PS5+Slim', rating: 4.9, description: '4K 120fps, SSD 1TB, DualSense.', category: 'PlayStation', badge: 'Top' },
  { id: 14, name: 'PlayStation 5 Pro', price: 6999.99, image: 'https://via.placeholder.com/600x600?text=PS5+Pro', rating: 5.0, description: '8K, Ray Tracing avançado, SSD 2TB.', category: 'PlayStation', badge: 'Pré-venda' },
];

const BRL = (v) => 'R$ ' + Number(v).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export default function Main() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('Todos');
  const [search, setSearch] = useState('');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cart') || '[]'); } catch { return []; }
  });
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('favorites') || '[]'); } catch { return []; }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [modalProduct, setModalProduct] = useState(null);
  const [justAdded, setJustAdded] = useState(null);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  const navigate = useNavigate();

  /* ---------- Auth ---------- */
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { navigate('/login'); return; }
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';
    fetch(`${API_URL}/mongo`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => {
        if (r.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('username');
          navigate('/login');
        }
      })
      .catch(() => {});
  }, [navigate]);

  /* ---------- Load products ---------- */
  useEffect(() => {
    const t = setTimeout(() => { setProducts(MOCK_PRODUCTS); setLoading(false); }, 600);
    return () => clearTimeout(t);
  }, []);

  /* ---------- Theme ---------- */
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  /* ---------- Persist ---------- */
  useEffect(() => { localStorage.setItem('cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('favorites', JSON.stringify(favorites)); }, [favorites]);

  /* ---------- Toasts ---------- */
  const pushToast = useCallback((msg, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600);
  }, []);

  /* ---------- Scroll lock ---------- */
  useEffect(() => {
    const lock = cartOpen || !!modalProduct || checkoutDone;
    document.body.style.overflow = lock ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [cartOpen, modalProduct, checkoutDone]);

  /* ---------- ESC to close ---------- */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { setCartOpen(false); setModalProduct(null); setCheckoutDone(false); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const okCat = category === 'Todos' || p.category === category;
      const okSearch = !search || p.name.toLowerCase().includes(search.toLowerCase());
      return okCat && okSearch;
    });
  }, [products, category, search]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/login');
  };

  const addToCart = (p, qty = 1) => {
    setCart((c) => {
      const next = [...c];
      for (let i = 0; i < qty; i++) next.push(p.id);
      return next;
    });
    setJustAdded(p.id);
    setCartBounce(true);
    setTimeout(() => setJustAdded(null), 900);
    setTimeout(() => setCartBounce(false), 500);
    pushToast(`"${p.name}" adicionado ao carrinho`, 'success');
  };

  const buyNow = (p) => {
    addToCart(p, 1);
    setModalProduct(null);
    setCartOpen(true);
  };

  const toggleFavorite = (id) => {
    setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  };

  const removeOne = (id) => {
    setCart((c) => {
      const i = c.indexOf(id);
      if (i === -1) return c;
      const next = [...c];
      next.splice(i, 1);
      return next;
    });
  };

  const removeAllOf = (id) => {
    setCart((c) => c.filter((x) => x !== id));
  };

  const clearCart = () => {
    setCart([]);
    pushToast('Carrinho limpo', 'info');
  };

  const checkout = () => {
    if (cart.length === 0) return;
    setCartOpen(false);
    setCheckoutDone(true);
    setCart([]);
  };

  /* ---------- Derived cart ---------- */
  const cartItems = useMemo(() => {
    const map = new Map();
    cart.forEach((id) => {
      const p = products.find((x) => x.id === id);
      if (!p) return;
      if (!map.has(id)) map.set(id, { product: p, qty: 0 });
      map.get(id).qty += 1;
    });
    return Array.from(map.values());
  }, [cart, products]);

  const cartCount = cart.length;
  const cartTotal = cartItems.reduce((s, it) => s + it.product.price * it.qty, 0);
  const cartOldTotal = cartItems.reduce((s, it) => s + (it.product.oldPrice || it.product.price) * it.qty, 0);
  const cartSavings = cartOldTotal - cartTotal;

  if (loading) {
    return (
      <div className="main-container">
        <div className="skeleton-grid">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="skeleton-card">
              <div className="skeleton-img" />
              <div className="skeleton-line" />
              <div className="skeleton-line short" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="main-container">
      {/* ===== Header ===== */}
      <header className="main-header">
        <div className="top-bar">
          <span className="user-greeting">
            Bem-vindo, <strong>{localStorage.getItem('username') || 'Usuário'}</strong>
          </span>
          <div className="top-actions">
            <button className="icon-btn" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} title="Alternar tema">
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            <button className={`icon-btn cart-btn ${cartBounce ? 'bounce' : ''}`} onClick={() => setCartOpen(true)} title="Carrinho">
              🛒 {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
            <button className="logout-button" onClick={handleLogout}>Sair</button>
          </div>
        </div>

        <h1>Nossos Produtos em Destaque</h1>
        <p>Descubra as melhores ofertas e novidades</p>
      </header>

      {/* ===== Filtros ===== */}
      <div className="filters">
        <input
          className="search-input"
          placeholder="🔍 Buscar produto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="chips">
          <button className={`chip ${category === 'Todos' ? 'active' : ''}`} onClick={() => setCategory('Todos')}>Todos</button>
          {CATEGORIES.map((c) => (
            <button key={c} className={`chip ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
      </div>

      {/* ===== Grid ===== */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔎</div>
          <h3>Nenhum produto encontrado</h3>
          <p>Tente outra busca ou categoria.</p>
          <button className="btn-ghost" onClick={() => { setSearch(''); setCategory('Todos'); }}>Limpar filtros</button>
        </div>
      ) : (
        <div className="products-grid">
          {filtered.map((p) => (
            <div key={p.id} className="product-card">
              <div className="product-image">
                <img src={p.image} alt={p.name} />
                {p.badge && <span className="badge">{p.badge}</span>}
                <button
                  className={`fav-btn ${favorites.includes(p.id) ? 'active' : ''}`}
                  onClick={() => toggleFavorite(p.id)}
                  title="Favoritar"
                >{favorites.includes(p.id) ? '❤️' : '🤍'}</button>
                <div className="product-overlay">
                  <button className="quick-view" onClick={() => setModalProduct(p)}>Visualizar</button>
                </div>
              </div>
              <div className="product-info">
                <span className="category-tag">{p.category}</span>
                <h3 className="product-name">{p.name}</h3>
                <div className="product-rating">
                  {"★".repeat(Math.floor(p.rating))}
                  {"☆".repeat(5 - Math.floor(p.rating))}
                  <span>({p.rating})</span>
                </div>
                <p className="product-description">{p.description}</p>
                <div className="price-row">
                  {p.oldPrice && <span className="old-price">{BRL(p.oldPrice)}</span>}
                  <span className="product-price">{BRL(p.price)}</span>
                </div>
                <div className="product-actions">
                  <button
                    className={`add-to-cart ${justAdded === p.id ? 'added' : ''}`}
                    onClick={() => addToCart(p)}
                  >
                    {justAdded === p.id ? '✓ Adicionado' : 'Adicionar'}
                  </button>
                  <button className="buy-now" onClick={() => buyNow(p)}>Comprar</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===== Drawer do carrinho ===== */}
      {cartOpen && (
        <div className="drawer-overlay" onClick={() => setCartOpen(false)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <h2>🛒 Carrinho <span className="drawer-count">{cartCount}</span></h2>
              <button className="icon-btn" onClick={() => setCartOpen(false)}>✕</button>
            </div>

            {cartItems.length === 0 ? (
              <div className="empty-state small">
                <div className="empty-icon">🛒</div>
                <h3>Carrinho vazio</h3>
                <p>Adicione produtos para começar.</p>
              </div>
            ) : (
              <>
                <ul className="cart-list">
                  {cartItems.map(({ product, qty }) => (
                    <li key={product.id} className="cart-item">
                      <img src={product.image} alt={product.name} />
                      <div className="cart-item-info">
                        <strong>{product.name}</strong>
                        <span className="cart-item-price">{BRL(product.price * qty)}</span>
                        <div className="qty-control">
                          <button onClick={() => removeOne(product.id)}>−</button>
                          <span>{qty}</span>
                          <button onClick={() => addToCart(product)}>+</button>
                        </div>
                      </div>
                      <button className="icon-btn danger" onClick={() => removeAllOf(product.id)} title="Remover">✕</button>
                    </li>
                  ))}
                </ul>

                <div className="cart-summary">
                  {cartSavings > 0 && (
                    <div className="savings">🎉 Você economiza {BRL(cartSavings)}</div>
                  )}
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <strong>{BRL(cartTotal)}</strong>
                  </div>
                  <div className="summary-row muted">
                    <span>Frete</span>
                    <span>Grátis</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total</span>
                    <strong>{BRL(cartTotal)}</strong>
                  </div>
                </div>

                <div className="cart-footer">
                  <button className="btn-ghost" onClick={clearCart}>Limpar</button>
                  <button className="buy-now" onClick={checkout}>Finalizar compra</button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* ===== Modal do produto ===== */}
      {modalProduct && (
        <div className="modal-overlay" onClick={() => setModalProduct(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModalProduct(null)}>✕</button>
            <div className="modal-body">
              <div className="modal-image">
                <img src={modalProduct.image} alt={modalProduct.name} />
                {modalProduct.badge && <span className="badge">{modalProduct.badge}</span>}
              </div>
              <div className="modal-info">
                <span className="category-tag">{modalProduct.category}</span>
                <h2>{modalProduct.name}</h2>
                <div className="product-rating">
                  {"★".repeat(Math.floor(modalProduct.rating))}
                  {"☆".repeat(5 - Math.floor(modalProduct.rating))}
                  <span>({modalProduct.rating})</span>
                </div>
                <p className="modal-desc">{modalProduct.description}</p>
                <div className="price-row">
                  {modalProduct.oldPrice && <span className="old-price">{BRL(modalProduct.oldPrice)}</span>}
                  <span className="product-price big">{BRL(modalProduct.price)}</span>
                </div>
                <div className="modal-actions">
                  <button className="add-to-cart" onClick={() => addToCart(modalProduct)}>Adicionar ao carrinho</button>
                  <button className="buy-now" onClick={() => buyNow(modalProduct)}>Comprar agora</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== Modal de sucesso ===== */}
      {checkoutDone && (
        <div className="modal-overlay" onClick={() => setCheckoutDone(false)}>
          <div className="modal success" onClick={(e) => e.stopPropagation()}>
            <div className="success-icon">✅</div>
            <h2>Compra realizada!</h2>
            <p>Recebemos seu pedido. Você receberá um e-mail com os detalhes.</p>
            <button className="buy-now" onClick={() => setCheckoutDone(false)}>Voltar às compras</button>
          </div>
        </div>
      )}

      {/* ===== Toasts ===== */}
      <div className="toast-stack">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.type}`}>{t.msg}</div>
        ))}
      </div>
    </div>
  );
}