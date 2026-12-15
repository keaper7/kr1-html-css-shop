import {useState} from 'react';
import { Link } from 'react-router-dom';

export default function OrderPage({cart, onClearCart}) {
  // состояния для полей ввода 
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')

  // состояние для текста ошибки и флажок отправки
  const [error, setError] = useState('')
  const [isSubmitted, setIsSubmitted] =useState(false)

  // Функция отправки формы:
  const handleSubmit = (e) => {
    // Отмена перезагрузки страницы при отправке формы
    e.preventDefault();

    // Проверяем, что ни одно из трёх полей не пустое после 
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError('Пожалуйста, заполните все поля доставки');
      return;
    }

    // Если все поля заполнены, очищаем ошибку, ставим isSubmitted в true и очищаем корзину
    setError('');
    setIsSubmitted(true);
    onClearCart();
  };

  // Итоговая сумма заказа
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Экран успешного оформления заказа
  if (isSubmitted) {
    return (
      <div className="container section status-box">
        <h1 className="section-title">Спасибо за заказ, {name}!</h1>
        <p style={{ color: 'var(--color-gray)', marginBottom: '15px' }}>
          Мы приняли вашу заявку и скоро свяжемся по номеру <strong>{phone}</strong> для подтверждения доставки.
        </p>
        <p style={{ color: 'var(--color-gray)', marginBottom: '30px' }}>
          Адрес доставки: {address}
        </p>
        <Link to="/" className="btn btn-primary">
          Вернуться на главную
        </Link>
      </div>
    );
  }

  // Если пользователь открыл страницу напрямую с пустой корзиной
  if (cart.length === 0) {
    return (
      <div className="container section status-box">
        <h1 className="section-title">Корзина пуста</h1>
        <p style={{ color: 'var(--color-gray)', marginBottom: '25px' }}>
          Добавьте ароматы в корзину, прежде чем оформлять заказ.
        </p>
        <Link to="/catalog" className="btn btn-primary">
          Перейти в каталог
        </Link>
      </div>
    );
  }

  // Основная форма заказа + сводка корзины
  return (
    <div className="container section">
      <h1 className="section-title">Оформление заказа</h1>

      <div style={{ display: 'flex', gap: '50px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <form onSubmit={handleSubmit} style={{ flex: '1 1 420px' }}>
          {error && (
            <div style={{ padding: '12px 16px', backgroundColor: '#fdecea', color: '#c0392b', borderRadius: '4px', marginBottom: '20px' }}>
              {error}
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Ваше имя</label>
            <input
              type="text"
              className="form-control"
              placeholder="Александр"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Телефон</label>
            <input
              type="tel"
              className="form-control"
              placeholder="+7 (999) 123-45-67"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Адрес доставки</label>
            <input
              type="text"
              className="form-control"
              placeholder="г. Москва, ул. Тверская, д. 10, кв. 5"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-large" style={{ marginTop: '10px' }}>
            Подтвердить заказ
          </button>
        </form>

        <div style={{ flex: '1 1 300px', padding: '25px', border: '1px solid #e5e5e5', borderRadius: '4px' }}>
          <h2 style={{ fontSize: '20px', marginBottom: '20px' }}>Ваш заказ</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
            {cart.map((item) => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                <span>{item.title} × {item.quantity}</span>
                <span>{(item.price * item.quantity).toLocaleString('ru-RU')} ₽</span>
              </div>
            ))}
          </div>

          <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: '15px', display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '18px' }}>
            <span>Итого:</span>
            <span>{totalPrice.toLocaleString('ru-RU')} ₽</span>
          </div>
        </div>
      </div>
    </div>
  );
}