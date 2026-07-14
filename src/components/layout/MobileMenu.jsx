import { Link } from 'react-router-dom';
import { useProducts } from '../../context/ProductContext';

export default function MobileMenu({ isOpen, onClose }) {
  const { allCategories, setSelectedCategory } = useProducts();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex lg:hidden">
      {/* Backdrop overlay */}
      <div className="fixed inset-0 bg-black/40 backdrop-blur-xs" onClick={onClose} />

      {/* Slide-over menu panel */}
      <div className="relative flex w-full max-w-xs flex-col overflow-y-auto bg-white p-6 shadow-xl ring-1 ring-black/5 animate-slide-in">
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-indigo-600">NexusShop Menu</span>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-500">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <div className="mt-8 space-y-6">
          <div className="flex flex-col gap-4">
            <Link to="/" onClick={onClose} className="text-base font-semibold text-gray-900 hover:text-indigo-600">
              Home Page
            </Link>
            <Link to="/products" onClick={onClose} className="text-base font-semibold text-gray-900 hover:text-indigo-600">
              Shop All Inventory
            </Link>
          </div>

          <hr className="border-gray-100" />

          {/* Categories Shortcuts */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Quick Browse</h4>
            <div className="mt-4 flex flex-col gap-3">
              {allCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    onClose();
                  }}
                  className="text-left text-sm font-medium text-gray-600 hover:text-indigo-600 capitalize"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}