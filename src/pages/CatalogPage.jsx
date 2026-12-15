import { useState, useEffect } from 'react';
import { getProducts } from '../api/productsApi';
import ProductCard from '../components/ProductCard';


export default function CatalogPage({ onAddToCart }) {
  // Состояния для загрузки данных с продуксАпи
  const [products, setProducts] = useState([]);     // Список всех товаров
  const [loading, setLoading] = useState(true);     // Идёт ли сейчас загрузка
  const [error, setError] = useState('');           // Текст ошибки, если что-то пошло не так

  // Состояния для фильтров, поиска и сортировки
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortBy, setSortBy] = useState('default');

  // Загружаем товары один раз при открытии страницы
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError(err.message || 'Ошибка загрузки каталога');
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  // Логика переключения чекбоксов категорий
  const handleCategoryChange = (category) => {
    if (selectedCategories.includes(category)) {
      // Если категория уже выбрана, убираем её из массива
      setSelectedCategories(selectedCategories.filter((item) => item !== category));
    } else {
      // Если не выбрана, добавляем в массив 
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  // Сброс всех фильтров
  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setSortBy('default');
  };

  // Фильтрация и сортировка товаров 
  const filteredProducts = products
    .filter((product) => {
      const matchSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
      return matchSearch && matchCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'cheap') return a.price - b.price;
      if (sortBy === 'expensive') return b.price - a.price;
      return 0;
    });

  // Если данные ещё качаются, показываем индикатор загрузки
  if (loading) {
    return <div className="container section status-box">Загрузка коллекции ароматов...</div>;
  }

  // Если произошла ошибка сети, показываем ошибку
  if (error) {
    return <div className="container section status-box" style={{ color: '#c0392b' }}>{error}</div>;
  }

  const categories = ['Восточные', 'Древесные', 'Гурманские', 'Цветочные', 'Свежие'];

  return (
    <div className="container section">
      <h1 className="section-title">Каталог парфюмерии</h1>

      <div className="catalog-layout">
        {/* Левая колонка, поиск и фильтры */}
        <aside className="sidebar">
          <h2 className="sidebar-title">Фильтры</h2>

          <div className="form-group">
            <label className="form-label">Поиск по названию</label>
            <input
              type="text"
              className="form-control"
              placeholder="Например, Layton..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <fieldset className="filter-group">
            <legend className="filter-legend">Семейство ароматов</legend>
            {categories.map((cat) => (
              <label key={cat} className="checkbox-label">
                <input
                  type="checkbox"
                  style={{ marginRight: '8px' }}
                  checked={selectedCategories.includes(cat)}
                  onChange={() => handleCategoryChange(cat)}
                />
                {cat}
              </label>
            ))}
          </fieldset>

          <button type="button" onClick={handleReset} className="btn btn-outline btn-large">
            Сбросить фильтры
          </button>
        </aside>

        {/* Правая колонка, сортировка и сетка карточек */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
            <span style={{ color: 'var(--color-gray)', fontSize: '14px' }}>
              Найдено ароматов: {filteredProducts.length}
            </span>

            <select
              className="form-control"
              style={{ width: '240px' }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">По умолчанию</option>
              <option value="cheap">Сначала дешевле</option>
              <option value="expensive">Сначала дороже</option>
            </select>
          </div>

          {/* Если после фильтрации товаров не осталось */}
          {filteredProducts.length === 0 ? (
            <div className="status-box">
              <p style={{ marginBottom: '20px' }}>По вашему запросу ничего не найдено.</p>
              <button type="button" onClick={handleReset} className="btn btn-primary">
                Сбросить фильтры
              </button>
            </div>
          ) : (
            <div className="catalog-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}