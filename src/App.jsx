import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';

// Dummy imports/placeholder layouts jab tak files populate nahi hoti
import Home from './pages/Home';
import AllProducts from './pages/AllProducts';
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/CartPage';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50/50 antialiased selection:bg-indigo-500 selection:text-white">
        {/* Global Navigation Layout */}
        <Header />
        
        {/* Dynamic Multi-Screen Viewport */}
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<AllProducts />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}