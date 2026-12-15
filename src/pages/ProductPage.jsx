import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../api/productsApi';

export default function ProductPage({ onAddToCart }) {
  // Вытаскиваем айди товара из адресной строки (catalog/:productId)
  const { productId } = useParams();

  // Состояния для одного товара, загрузки и ошибки
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Загружаем данные конкретного парфюма
  useEffect(() => {
    async function loadProduct() {
      try {
        setLoading(true);
        setError('');
        const data = await getProductById(productId);
        setProduct(data || null);
      } catch (err) {
        setError(err.message || 'Ошибка загрузки товара');
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [productId]);

  // Состояние загрузки
  if (loading) {
    return <div className="container section status-box">Загрузка информации об аромате...</div>;
  }

  // Состояние сетевой ошибки
  if (error) {
    return <div className="container section status-box" style={{ color: '#c0392b' }}>{error}</div>;
  }

  // Если товар с таким ID не найден (catalog/999)
  if (!product) {
    return (
      <div className="container section status-box">
        <h2 style={{ marginBottom: '15px' }}>Товар не найден</h2>
        <p style={{ color: 'var(--color-gray)', marginBottom: '25px' }}>
          Возможно, аромат был снят с продажи или ссылка устарела.
        </p>
        <Link to="/catalog" className="btn btn-primary">
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  // Основная карточка товара
  return (
    <div className="container section">
      <div style={{ marginBottom: '30px' }}>
        <Link to="/catalog" style={{ color: 'var(--color-gray)', textDecoration: 'none', fontSize: '14px' }}>
          ← Назад в каталог
        </Link>
      </div>

      <div style={{ display: 'flex', gap: '50px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 380px', position: 'relative' }}>
          {product.badge && <span className="badge">{product.badge}</span>}
          <img
            src={product.image}
            alt={product.title}
            style={{ width: '100%', maxHeight: '480px', objectFit: 'cover', borderRadius: '4px' }}
          />
        </div>

        <div style={{ flex: '1 1 400px' }}>
          <p className="card-category" style={{ marginBottom: '10px' }}>
            {product.category} • {product.volume}
          </p>

          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', marginBottom: '15px' }}>
            {product.title}
          </h1>

          <p style={{ fontSize: '14px', color: 'var(--color-gray)', marginBottom: '20px' }}>
            Рейтинг покупателей: ★ {product.rating} / 5
          </p>

          <div style={{ fontSize: '28px', fontWeight: '700', marginBottom: '20px' }}>
            {product.price.toLocaleString('ru-RU')} ₽
          </div>

          <p style={{ fontSize: '14px', marginBottom: '25px', color: product.inStock ? '#2e7d32' : '#c0392b' }}>
            {product.inStock ? '✓ В наличии, готов к отправке' : '✕ Нет в наличии'}
          </p>

          <p style={{ lineHeight: '1.7', color: '#444', marginBottom: '35px' }}>
            {product.description}
          </p>

          <button
            type="button"
            className="btn btn-primary btn-large"
            disabled={!product.inStock}
            onClick={() => onAddToCart && onAddToCart(product)}
          >
            {product.inStock ? 'Добавить в корзину' : 'Ожидается поступление'}
          </button>
        </div>
      </div>
    </div>
  );
}