import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="container section">
      <div className="status-box">
        <h1 style={{ fontSize: '72px', color: 'var(--color-dark)', marginBottom: '15px' }}>
          404
        </h1>
        <h2 style={{ fontSize: '32px', color: 'var(--color-dark)', marginBottom: '20px' }}>
          Страница не найдена
        </h2>
        <p style={{ marginBottom: '35px' }}>
          Возможно, ссылка устарела или вы ошиблись при вводе адреса.
        </p>
        <Link to="/catalog" className="btn btn-primary">
          Перейти в каталог
        </Link>
      </div>
    </div>
  );
}