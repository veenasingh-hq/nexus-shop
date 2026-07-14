import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function CartPage() {
  const {
    cartItems,
    subtotal,
    deliveryCharges,
    totalAmount,
    updateQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-16 text-center shadow-xs ring-1 ring-gray-100 max-w-md mx-auto mt-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 text-2xl">🛒</div>
        <h3 className="mt-4 text-xl font-bold text-gray-900">Your Cart is Empty</h3>
        <p className="mt-2 text-sm text-gray-500">Looks like you haven't added anything to your cart yet. Explore our premium gadgets portfolio!</p>
        <Link
          to="/products"
          className="mt-6 inline-block rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">Your Cart</h2>
          <p className="text-sm text-gray-500">Manage your active selections ({cartItems.length} items)</p>
        </div>
        <button
          onClick={clearCart}
          className="text-sm font-semibold text-rose-600 hover:text-rose-500 px-3 py-1.5 rounded-lg hover:bg-rose-50 transition-colors"
        >
          Clear All
        </button>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        
        {/* 📋 LEFT: ITEMS TABLE SECTION */}
        <div className="flex-1 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row items-center justify-between bg-white p-4 rounded-2xl ring-1 ring-gray-100 gap-4 transition-all hover:shadow-md"
            >
              {/* Image & Title Info */}
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gray-50 p-2 flex items-center justify-center">
                  <img src={item.image} alt={item.title} className="h-full max-h-full object-contain mix-blend-multiply" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-800 line-clamp-1 max-w-xs">{item.title}</h3>
                  <p className="text-xs text-gray-400 mt-0.5 capitalize">{item.category}</p>
                  <p className="text-sm font-bold text-gray-900 mt-1">${item.price.toFixed(2)}</p>
                </div>
              </div>

              {/* Counter Stepper & Actions */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0">
                <div className="flex items-center rounded-xl bg-slate-50 p-1 ring-1 ring-gray-100">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-600 hover:bg-white hover:text-indigo-600 transition-all font-bold"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-sm font-bold text-gray-800">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-600 hover:bg-white hover:text-indigo-600 transition-all font-bold"
                  >
                    +
                  </button>
                </div>

                {/* Final Calculation & Remove Cross */}
                <div className="flex items-center gap-4">
                  <span className="text-base font-bold text-gray-900 w-20 text-right">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-1.5 rounded-lg text-gray-400 hover:bg-rose-50 hover:text-rose-500 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 💳 RIGHT: PRICE DETAILS SUMMARY PANEL */}
        <aside className="w-full shrink-0 lg:w-80 bg-white p-6 rounded-2xl ring-1 ring-gray-100 h-fit space-y-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Price Details</h3>
            <p className="text-xs text-gray-400 mt-0.5">Summary of your cart transaction</p>
          </div>

          <hr className="border-gray-100" />

          <div className="space-y-3 text-sm font-medium text-gray-600">
            <div className="flex justify-between">
              <span>Total MRP</span>
              <span className="text-gray-900 font-semibold">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Charges</span>
              {deliveryCharges === 0 ? (
                <span className="text-green-600 font-semibold">FREE</span>
              ) : (
                <span className="text-gray-900 font-semibold">${deliveryCharges.toFixed(2)}</span>
              )}
            </div>
          </div>

          <hr className="border-gray-100" />

          <div className="flex justify-between text-base font-bold text-gray-900">
            <span>Total Amount</span>
            <span className="text-indigo-600 text-lg">${totalAmount.toFixed(2)}</span>
          </div>

          <button
            onClick={() => alert('Order Placed Successfully! Mock payment integrated.')}
            className="w-full rounded-xl bg-indigo-600 py-3 text-center text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 active:scale-[0.99] transition-all"
          >
            Proceed to Checkout
          </button>

          <div className="flex items-center justify-center gap-2 text-[11px] text-gray-400 font-medium">
            <span>🔒 Secure Checkout</span>
            <span>•</span>
            <span>100% Safe Payments</span>
          </div>
        </aside>

      </div>
    </div>
  );
}