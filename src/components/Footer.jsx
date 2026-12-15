import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4 className="footer-title">AURA Parfums</h4>
            <p style={{ color: 'var(--color-gray)', fontSize: '14px', maxWidth: '300px' }}>
              Нишевая и селективная парфюмерия с доставкой по всей России.
            </p>
          </div>
          
          <div>
            <h4 className="footer-title">Навигация</h4>
            <ul className="footer-list">
              <li><Link to="/">Главная</Link></li>
              <li><Link to="/catalog">Каталог</Link></li>
              <li><Link to="/order">Оформить заявку</Link></li>
              <li><Link to="/cart">Корзина</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <span>© 2026 AURA Parfums.</span>
          <span>React + Vite SPA</span>
        </div>
      </div>
    </footer>
  );
}