import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import OrderPage from './pages/OrderPage';


export default function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : []; 
  });
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);
  const handleAddToCart = (product) => {
    const existIn = cart.find((item) => item.id === product.id);
    if (existIn) {
      setCart(cart.map((item) => {
        if (item.id === product.id) {
          return { ...item, quantity: item.quantity + 1 };
        } else {
          return item;
        }
      }))
    } else {
      setCart([...cart,{...product, quantity: 1 } ]);
    }
  }
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleRemoveFromCart = (productId) => {
    setCart(cart.filter((item) => item.id !== productId));
  };
  const handleDecreaseQuantity = (product) => {
    if (product.quantity === 1) {
      handleRemoveFromCart(product.id);
    } else {
      setCart(cart.map((item) => {
        if (item.id === product.id) {
          return {...item, quantity: item.quantity - 1 };
        } else {
          return item;
        }
      }))
    }
  }
  const handleClearCart = () => {
    setCart([]);
  };
  return (
    <BrowserRouter>
      {/* Шапка видна всегда */}
      <Header cartCount={totalCount} />

      {/* Тут суета */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          

          <Route path="/catalog" element={<CatalogPage onAddToCart={handleAddToCart}/>} />
          <Route path="/catalog/:productId" element={<ProductPage onAddToCart={handleAddToCart}/>} />
          <Route path="/order" element={<OrderPage cart={cart} onClearCart={handleClearCart} />} />
          <Route path="/cart" element={<CartPage cart={cart} onAddToCart={handleAddToCart} onDecreaseQuantity={handleDecreaseQuantity} onRemoveFromCart={handleRemoveFromCart} />} />
          
          {/* любые несуществующие маршруты */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* Подвал виден всегда */}
      <Footer />
    </BrowserRouter>
  );
}