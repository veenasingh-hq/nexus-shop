import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const { products, loading } = useProducts();
  const { addToCart } = useCart();

  // URL id string hoti hai, isliye numeric check ke liye typecast karenge
  const product = products.find((p) => p.id === Number(id));

  if (loading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="rounded-3xl bg-white p-12 text-center shadow-xs ring-1 ring-gray-100 max-w-md mx-auto mt-12">
        <h3 className="text-xl font-bold text-gray-900">Product Not Found</h3>
        <p className="mt-2 text-sm text-gray-500">The item you are looking for does not exist or has been removed.</p>
        <Link
          to="/products"
          className="mt-6 inline-block rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const { title, price, image, description, category, rating } = product;

  return (
    <div className="space-y-8 mt-6">
      {/* Breadcrumb Navigation */}
      <nav className="flex text-sm text-gray-500 gap-2 items-center">
        <Link to="/" className="hover:text-indigo-600">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-indigo-600">Products</Link>
        <span>/</span>
        <span className="text-gray-800 capitalize truncate max-w-50">{category}</span>
      </nav>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 bg-white p-6 md:p-10 rounded-3xl ring-1 ring-gray-100">
        
        {/* Product Image Section */}
        <div className="flex items-center justify-center rounded-2xl bg-slate-50 p-6 md:p-12">
          <img
            src={image}
            alt={title}
            className="max-h-87.5 object-contain mix-blend-multiply transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* Details & Action Section */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600 uppercase tracking-wider">
              {category}
            </span>
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">{title}</h1>

            {/* Ratings Summary */}
            {rating && (
              <div className="flex items-center gap-2 text-sm">
                <div className="flex items-center gap-1 rounded-md bg-amber-50 px-2 py-1 text-amber-700 font-bold">
                  <span>★</span>
                  <span>{rating.rate}</span>
                </div>
                <span className="text-gray-400">Based on {rating.count} ratings</span>
              </div>
            )}

            <hr className="border-gray-100" />

            {/* Price block */}
            <div className="space-y-1">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-gray-900">${price.toFixed(2)}</span>
                <span className="text-sm text-gray-400 line-through">${(price * 1.25).toFixed(2)}</span>
                <span className="text-sm font-semibold text-green-600">20% OFF</span>
              </div>
              <p className="text-xs text-gray-400">Inclusive of all local taxes</p>
            </div>

            <hr className="border-gray-100" />

            {/* Description Paragraph */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Product Description</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={() => addToCart(product)}
              className="flex-1 rounded-xl bg-indigo-600 py-3.5 px-6 text-center text-sm font-semibold text-white hover:bg-indigo-500 transition-colors active:scale-[0.98]"
            >
              Add to Bag
            </button>
            <Link
              to="/products"
              className="rounded-xl border border-gray-200 py-3.5 px-6 text-center text-sm font-semibold text-gray-700 hover:bg-slate-50 transition-colors"
            >
              Back to Products
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}