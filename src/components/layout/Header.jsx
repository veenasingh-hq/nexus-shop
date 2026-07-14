import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useProducts } from '../../context/ProductContext';
import MobileMenu from './MobileMenu'; // Mobile view menu drawer

export default function Header() {
  const { cartCount } = useCart();
  const { searchQuery, setSearchQuery } = useProducts();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter') {
      navigate('/products');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Mobile Menu Burger Trigger */}
        <button
          onClick={() => setIsMenuOpen(true)}
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-50 lg:hidden"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>

        {/* Logo / Branding */}
        <Link to="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight text-indigo-600 sm:text-2xl">
            NexusShop
          </span>
        </Link>

        {/* Live Search Bar */}
        <div className="hidden w-full max-w-md px-4 sm:block">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products and press Enter..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchSubmit}
              className="w-full rounded-full bg-gray-50 py-2 pl-10 pr-4 text-sm text-gray-800 outline-none ring-1 ring-gray-200 focus:bg-white focus:ring-2 focus:ring-indigo-500 transition-all"
            />
            <div className="absolute top-2.5 left-3.5 text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.603 10.602Z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Right Navigation Controls */}
        <div className="flex items-center gap-6">
          <Link to="/products" className="hidden lg:block text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
            Shop All
          </Link>
          
          {/* Cart Icon */}
          <Link to="/cart" className="relative p-2 text-gray-700 hover:text-indigo-600 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white ring-2 ring-white">
                {cartCount}
              </span>
            )}
          </Link>

          <div className="h-8 w-8 overflow-hidden rounded-full ring-2 ring-gray-100">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop"
              alt="User profile"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Inject Mobile Dropdown Menu Drawer Element */}
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </header>
  );
}