import { Link } from 'react-router-dom';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">

      {product.badge && <span className="badge">{product.badge}</span>}

      <img 
        src={product.image} 
        alt={product.title} 
        className="card-img" 
      />

      <div className="card-content">
        <h3 className="card-title">
          <Link to={`/catalog/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            {product.title}
          </Link>
        </h3>

        <p className="card-category">
          {product.category}
        </p>

        <span className="card-price">
          {product.price.toLocaleString('ru-RU')} ₽
        </span>

        <p style={{ fontSize: '13px', marginBottom: '15px', color: product.inStock ? '#2e7d32' : '#c0392b' }}>
          {product.inStock ? 'В наличии' : 'Нет в наличии'}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: 'auto' }}>
          <Link to={`/catalog/${product.id}`} className="btn btn-outline">
            Подробнее
          </Link>

          <button 
            type="button" 
            className="btn btn-primary"
            disabled={!product.inStock}
            onClick={() => onAddToCart && onAddToCart(product)}
          >
            {product.inStock ? 'В корзину' : 'Ожидается'}
          </button>
        </div>
      </div>
    </article>
  );
}