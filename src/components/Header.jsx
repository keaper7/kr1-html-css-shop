import { Link, NavLink } from 'react-router-dom';

export default function Header({ cartCount = 0 }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">AURA</Link>
        
        <nav>
          <ul className="nav-list">
            <li>
              <NavLink to="/" end className="nav-link">
                Главная
              </NavLink>
            </li>
            <li>
              <NavLink to="/catalog" className="nav-link">
                Каталог
              </NavLink>
            </li>
            <li>
              <NavLink to="/order" className="nav-link">
                Заказ
              </NavLink>
            </li>
            <li>
              <NavLink to="/cart" className="nav-link">
                Корзина {cartCount > 0 && `(${cartCount})`}
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}