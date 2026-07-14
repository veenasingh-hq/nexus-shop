import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom'; // Link standard router hook import karein

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { id, title, price, image, rating } = product;

  const truncatedTitle = title.length > 45 ? `${title.substring(0, 45)}...` : title;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl bg-white p-4 ring-1 ring-gray-100 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-100/40 hover:ring-indigo-100">
      
      {/* Product Image Wrapper - Clickable to detail page */}
      <Link to={`/product/${id}`} className="relative aspect-square w-full overflow-hidden rounded-xl bg-gray-50 p-4 flex items-center justify-center">
        <img
          src={image}
          alt={title}
          className="h-full max-h-40 object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />
        
        {rating && (
          <div className="absolute bottom-2 left-2 flex items-center gap-1 rounded-md bg-white/90 backdrop-blur-xs px-2 py-0.5 text-xs font-semibold text-gray-700 shadow-xs ring-1 ring-black/5">
            <span className="text-amber-500">★</span>
            <span>{rating.rate}</span>
            <span className="text-gray-400 font-normal">({rating.count})</span>
          </div>
        )}
      </Link>

      {/* Product Information */}
      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div>
          {/* Title - Clickable to detail page */}
          <Link to={`/product/${id}`}>
            <h3 className="text-sm font-medium text-gray-800 group-hover:text-indigo-600 transition-colors line-clamp-2 min-h-10">
              {truncatedTitle}
            </h3>
          </Link>
          
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-base font-bold text-gray-900">${price.toFixed(2)}</span>
            <span className="text-xs text-gray-400 line-through">${(price * 1.25).toFixed(2)}</span>
            <span className="text-xs font-semibold text-green-600">20% OFF</span>
          </div>
        </div>

        <button
          onClick={(e) => {
            e.preventDefault();
            addToCart(product);
          }}
          className="mt-4 w-full rounded-xl bg-indigo-50 py-2.5 text-center text-sm font-semibold text-indigo-600 transition-all duration-200 hover:bg-indigo-600 hover:text-white active:scale-[0.98]"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}