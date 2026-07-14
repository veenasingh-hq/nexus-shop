import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/product/ProductCard';

export default function AllProducts() {
  const {
    products,
    allCategories,
    loading,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    sortBy,
    setSortBy
  } = useProducts();

  return (
    <div className="flex flex-col gap-8 lg:flex-row">
      
      {/* 🛠️ LEFT SIDEBAR: FILTERS COMPONENT */}
      <aside className="w-full shrink-0 lg:w-64 space-y-8 bg-white p-6 rounded-2xl ring-1 ring-gray-100 h-fit sticky top-24">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Filters</h3>
          <p className="text-xs text-gray-400 mt-0.5">Refine your gadget ecosystem</p>
        </div>

        <hr className="border-gray-100" />

        {/* 1. Category Switcher */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-gray-700">Categories</h4>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`text-left px-3 py-2 text-sm rounded-xl transition-all capitalize ${
                selectedCategory === 'all'
                  ? 'bg-indigo-600 font-semibold text-white'
                  : 'text-gray-600 hover:bg-slate-50'
              }`}
            >
              All Products
            </button>
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-left px-3 py-2 text-sm rounded-xl transition-all capitalize ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 font-semibold text-white'
                    : 'text-gray-600 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
            ))}
          </div>
        </div>

        <hr className="border-gray-100" />

        {/* 2. Price Range Slider */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <h4 className="font-semibold text-gray-700">Price Range</h4>
            <span className="font-bold text-indigo-600">${priceRange}</span>
          </div>
          <input
            type="range"
            min="0"
            max="1000"
            step="10"
            value={priceRange}
            onChange={(e) => setPriceRange(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
          <div className="flex justify-between text-xs text-gray-400">
            <span>$0</span>
            <span>$1000</span>
          </div>
        </div>
      </aside>

      {/* 🛍️ RIGHT DISPLAY: DATA GRID FRAME */}
      <section className="flex-1 space-y-6">
        
        {/* Top Control Bar (Sort Selection & Counts) */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-white p-4 rounded-2xl ring-1 ring-gray-100">
          <p className="text-sm text-gray-500 font-medium">
            Showing <span className="text-gray-900 font-bold">{products.length}</span> results found
          </p>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <label htmlFor="sort" className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Sort by:</label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-gray-100 bg-slate-50 px-3 py-1.5 text-sm font-medium text-gray-700 outline-none focus:border-indigo-500 focus:bg-white"
            >
              <option value="popular">Popularity</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Live Loading state or Empty Results Engine */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, idx) => (
              <div key={idx} className="animate-pulse rounded-2xl bg-white p-4 h-80 ring-1 ring-gray-100" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-3xl bg-white p-16 text-center shadow-xs ring-1 ring-gray-100">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 text-xl">🔍</div>
            <h3 className="mt-4 text-base font-bold text-gray-900">No products found</h3>
            <p className="mt-1 text-sm text-gray-500 max-w-xs mx-auto">Try adjusting your filters or search keywords to locate your desired stock.</p>
          </div>
        ) : (
          /* Responsive Layout Mapping */
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

    </div>
  );
}