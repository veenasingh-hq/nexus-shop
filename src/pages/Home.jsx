import { Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/product/ProductCard';

export default function Home() {
  const { products, allCategories, loading, setSelectedCategory } = useProducts();
  const navigate = useNavigate();

  // Custom Category Display Mapping (Figma style clean illustrations/mock-icons text)
  const categoryMeta = {
    "electronics": "⚡ Electronics",
    "jewelery": "💎 Jewelry",
    "men's clothing": "👕 Men's Wear",
    "women's clothing": "👗 Women's Wear"
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    navigate('/products'); // Category click karte hi product grid window open hogi
  };

  // Best selling row ke liye top rated 4-5 products squeeze kar lete hain
  const bestSellers = products ? [...products].sort((a,b) => b.rating?.rate - a.rating?.rate).slice(0, 4) : [];

  return (
    <div className="space-y-12">
      
      {/* 1. HERO BANNER SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-radial from-indigo-100/60 to-purple-50/40 p-8 md:p-12 lg:flex lg:items-center lg:justify-between">
        <div className="max-w-xl space-y-6">
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600 ring-1 ring-indigo-600/10">
            Exclusive Summer Drop
          </span>
          <h1 className="text-4xl font-black tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            Big Deals On <br />
            <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Top Brands
            </span>
          </h1>
          <p className="text-base text-gray-600 max-w-sm">
            Smart choices, premium quality, best prices. Shop the latest handpicked trends today!
          </p>
          <div className="flex items-center gap-4">
            <Link
              to="/products"
              className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 transition-colors"
            >
              Shop Now
            </Link>
            <button className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-indigo-600 transition-colors">
              <span>Watch Video</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-sm text-xs">▶</span>
            </button>
          </div>
        </div>

        {/* Hero Image Matching Figma Aesthetics */}
        <div className="mt-8 flex justify-center lg:mt-0 lg:w-1/2">
          <div className="relative h-64 w-64 sm:h-80 sm:w-80 md:h-96 md:w-96">
            <div className="absolute inset-0 rounded-full bg-linear-to-tr from-indigo-200/50 to-purple-200/20 blur-2xl" />
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop"
              alt="Premium Headphones Banner Mock"
              className="relative h-full w-full object-contain animate-float drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">Shop By Category</h2>
          <button onClick={() => handleCategoryClick('all')} className="text-sm font-semibold text-indigo-600 hover:text-indigo-500">
            View All
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className="group flex flex-col items-center justify-center rounded-2xl bg-white p-6 ring-1 ring-gray-100 transition-all duration-200 hover:shadow-lg hover:shadow-indigo-100/40 hover:ring-indigo-100"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-50 group-hover:bg-indigo-50 text-2xl transition-colors">
                {categoryMeta[cat]?.split(' ')[0] || "📦"}
              </div>
              <span className="mt-3 text-sm font-medium text-gray-700 group-hover:text-indigo-600 transition-colors capitalize">
                {categoryMeta[cat]?.split(' ').slice(1).join(' ') || cat}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. BEST SELLING PRODUCTS */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">Best Selling Products</h2>
          <Link to="/products" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500">
            View All
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, idx) => (
              <div key={idx} className="animate-pulse rounded-2xl bg-white p-4 h-72 ring-1 ring-gray-100" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

    </div>
  );
}