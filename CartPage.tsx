import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Loading } from '../components/ui/Loading';
import { Button } from '../components/ui/Button';

export function CartPage() {
  const { items, loading, totalItems, subtotal, removeItem, updateQuantity } = useCart();
  const { user } = useAuth();

  const tax = subtotal * 0.08;
  const shipping = subtotal > 100 ? 0 : 9.99;
  const total = subtotal + tax + shipping;

  if (loading) return <Loading text="Loading cart..." />;

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <ShoppingBag className="w-16 h-16 text-secondary-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-secondary-900 mb-4">Sign in to view your cart</h2>
          <p className="text-secondary-600 mb-8">
            Your shopping cart is waiting. Sign in to continue to checkout.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login">
              <Button size="lg">Sign In</Button>
            </Link>
            <Link to="/register">
              <Button variant="outline" size="lg">Create Account</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <ShoppingBag className="w-16 h-16 text-secondary-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-secondary-900 mb-4">Your cart is empty</h2>
          <p className="text-secondary-600 mb-8">
            Looks like you haven't added anything yet. Start shopping to fill your cart with amazing products!
          </p>
          <Link to="/products">
            <Button size="lg">
              Start Shopping
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-secondary-900 mb-8">
          Shopping Cart ({totalItems} {totalItems === 1 ? 'item' : 'items'})
        </h1>

        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => {
              const product = item.product;
              if (!product) return null;

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-xl shadow-sm p-4 sm:p-6 flex gap-4 sm:gap-6"
                >
                  {/* Product Image */}
                  <Link
                    to={`/products/${product.slug}`}
                    className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 bg-secondary-100 rounded-lg overflow-hidden"
                  >
                    <img
                      src={product.images[0] || 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=200'}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </Link>

                  {/* Product Info */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex-1">
                      <Link
                        to={`/products/${product.slug}`}
                        className="text-lg font-semibold text-secondary-900 hover:text-primary-600 line-clamp-2"
                      >
                        {product.name}
                      </Link>
                      {product.category && (
                        <p className="text-sm text-secondary-500 mt-1">{product.category.name}</p>
                      )}
                      <p className="text-lg font-bold text-secondary-900 mt-2">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-secondary-300 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-1.5 hover:bg-secondary-50 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-3 py-1.5 font-medium min-w-[2.5rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          disabled={item.quantity >= product.quantity}
                          className="px-3 py-1.5 hover:bg-secondary-50 transition-colors disabled:opacity-50"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-secondary-400 hover:text-error-600 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Item Total - Desktop */}
                  <div className="hidden sm:flex flex-col items-end justify-between">
                    <p className="text-lg font-bold text-secondary-900">
                      ${(product.price * item.quantity).toFixed(2)}
                    </p>
                    {item.quantity > 1 && (
                      <p className="text-sm text-secondary-500">
                        ${product.price.toFixed(2)} each
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="mt-8 lg:mt-0">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              <h2 className="text-lg font-bold text-secondary-900 mb-6">Order Summary</h2>

              <div className="space-y-4">
                <div className="flex justify-between text-secondary-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-secondary-600">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-secondary-600">
                  <span>Shipping</span>
                  {shipping === 0 ? (
                    <span className="text-success-600 font-medium">Free</span>
                  ) : (
                    <span>${shipping.toFixed(2)}</span>
                  )}
                </div>
                {subtotal < 100 && (
                  <p className="text-sm text-secondary-500 bg-primary-50 p-3 rounded-lg">
                    Add ${(100 - subtotal).toFixed(2)} more for free shipping!
                  </p>
                )}
                <hr className="border-secondary-200" />
                <div className="flex justify-between text-lg font-bold text-secondary-900">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <Link to="/checkout" className="block mt-6">
                <Button size="lg" className="w-full">
                  Proceed to Checkout
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>

              <Link to="/products" className="block mt-4">
                <Button variant="ghost" size="lg" className="w-full">
                  Continue Shopping
                </Button>
              </Link>

              {/* Security Badges */}
              <div className="mt-6 pt-6 border-t border-secondary-200">
                <div className="flex items-center justify-center gap-4 text-secondary-500 text-sm">
                  <span>Secure Checkout</span>
                  <span>|</span>
                  <span>SSL Encrypted</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
