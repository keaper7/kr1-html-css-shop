import {Link} from 'react-router-dom';

export default function CartPage({cart, onAddToCart, onDecreaseQuantity, onRemoveFromCart}) {

  if (cart.length === 0) {
    return (
      <div className="container section">
        <h1>Корзина</h1>
        <p>Ваша корзина пуста.</p>
        <Link to="/catalog" className="btn btn-primary">Перейти в каталог</Link>
      </div>
    );
  }
  const totalPrice = cart.reduce ((sum, item) => sum + item.price * item.quantity, 0);
  
  return (
    <div className="container section">
      <h1 className="section-title">Корзина</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' }}>
        {cart.map((item) => (
          <div
            key={item.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
              padding: '20px',
              border: '1px solid #e5e5e5',
              borderRadius: '4px',
              flexWrap: 'wrap'
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }}
            />

            <div style={{ flex: '1 1 200px' }}>
              <Link to={`/catalog/${item.id}`} style={{ fontWeight: '600', textDecoration: 'none', color: 'inherit' }}>
                {item.title}
              </Link>
              <p style={{ color: 'var(--color-gray)', fontSize: '14px', marginTop: '4px' }}>
                {item.price.toLocaleString('ru-RU')} ₽ / шт.
              </p>
            </div>

            {/* кнопка "-", число quantity и кнопка "+" */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button type="button" className="btn btn-outline" onClick={() => onDecreaseQuantity(item)}>-</button>
              <span style={{ fontWeight: '600' }}>{item.quantity}</span>
              <button type="button" className="btn btn-outline" onClick={() => onAddToCart(item)}>+</button>
            </div>

            <div style={{ fontWeight: '700', minWidth: '110px', textAlign: 'right' }}>
              {(item.price * item.quantity).toLocaleString('ru-RU')} ₽
            </div>

            {/* Кнопка "Удалить" */}
            <button type="button" onClick={() => onRemoveFromCart(item.id)} style={{ background: 'none', border: 'none', color: '#c0392b', cursor: 'pointer' }}>Удалить</button>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #e5e5e5', paddingTop: '25px' }}>
        <div style={{ fontSize: '22px', fontWeight: '700' }}>
          Итого: {totalPrice.toLocaleString('ru-RU')} ₽
        </div>
        <Link to="/order" className="btn btn-primary btn-large">
          Оформить заказ
        </Link>
      </div>
    </div>
  );
}