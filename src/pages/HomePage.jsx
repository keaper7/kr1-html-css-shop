import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <h1>Искусство нишевой парфюмерии</h1>
          <p>
            Авторские композиции из редких ингредиентов. Найдите аромат, который станет вашей второй кожей.
          </p>
          <Link to="/catalog" className="btn btn-primary">
            Смотреть коллекцию
          </Link>
        </div>

        <div className="hero-image">
          <img src="/images/layton-hero.webp" alt="AURA Parfums" />
        </div>
      </section>

      <section className="container section">
        <h2 className="section-title">Философия AURA</h2>
        <div className="products-grid" style={{ textAlign: 'center' }}>
          <div>
            <h3 style={{ fontSize: '24px', marginBottom: '10px' }}>Редкие эссенции</h3>
            <p style={{ color: 'var(--color-gray)', fontSize: '14px' }}>
              Используем натуральные масла уда, амбры, шафрана и мадагаскарской ванили.
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: '24px', marginBottom: '10px' }}>Стойкость до 24 часов</h3>
            <p style={{ color: 'var(--color-gray)', fontSize: '14px' }}>
              Высокая концентрация парфюмерной композиции (Extrait de Parfum).
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: '24px', marginBottom: '10px' }}>Быстрая доставка</h3>
            <p style={{ color: 'var(--color-gray)', fontSize: '14px' }}>
              Бережная упаковка и доставка курьером в день оформления заказа.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}