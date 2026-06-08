import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CreditCard, Lock, ShoppingBag, ArrowLeft, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder, getProfile } from '../lib/api';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import type { Profile, Order } from '../types';

export function CheckoutPage() {
  const { items, subtotal, totalItems } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState<'shipping' | 'payment' | 'confirmation'>('shipping');
  const [loading, setLoading] = useState(false);
  const [_profile, setProfile] = useState<Profile | null>(null);

  const [shippingForm, setShippingForm] = useState({
    fullName: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'US',
    phone: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [order, setOrder] = useState<Order | null>(null);

  const tax = subtotal * 0.08;
  const shipping = subtotal > 100 ? 0 : 9.99;
  const total = subtotal + tax + shipping;

  useEffect(() => {
    if (!user) {
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
      return;
    }

    const fetchProfile = async () => {
      try {
        const profileData = await getProfile();
        if (profileData) {
          setProfile(profileData);
          setShippingForm(prev => ({
            ...prev,
            fullName: profileData.full_name || prev.fullName,
            address: profileData.address || prev.address,
            city: profileData.city || prev.city,
            state: profileData.state || prev.state,
            postalCode: profileData.postal_code || prev.postalCode,
            phone: profileData.phone || prev.phone,
          }));
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    };
    fetchProfile();
  }, [user, navigate]);

  if (items.length === 0 && step !== 'confirmation') {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-secondary-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-secondary-900 mb-4">Your cart is empty</h2>
          <Link to="/products">
            <Button>Browse Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleShippingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = await createOrder({
        items: items.map(item => ({
          product_id: item.product_id,
          quantity: item.quantity,
          price: item.product?.price || 0,
        })),
        shipping_address: {
          full_name: shippingForm.fullName,
          address: shippingForm.address,
          city: shippingForm.city,
          state: shippingForm.state,
          postal_code: shippingForm.postalCode,
          country: shippingForm.country,
          phone: shippingForm.phone,
        },
        payment_method: paymentMethod,
      });

      setOrder(orderData);
      setStep('confirmation');
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Failed to process order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (step === 'confirmation' && order) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-secondary-50">
        <div className="max-w-lg w-full mx-4 bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="w-20 h-20 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-success-600" />
          </div>
          <h1 className="text-3xl font-bold text-secondary-900 mb-4">Order Confirmed!</h1>
          <p className="text-secondary-600 mb-6">
            Thank you for your purchase. Your order has been placed successfully.
          </p>
          <div className="bg-secondary-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-secondary-500">Order Number</p>
            <p className="text-xl font-bold text-secondary-900">{order.order_number}</p>
          </div>
          <p className="text-sm text-secondary-500 mb-8">
            We'll send you an email confirmation with your order details and tracking information.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to={`/orders/${order.id}`} className="flex-1">
              <Button variant="outline" className="w-full">View Order</Button>
            </Link>
            <Link to="/products" className="flex-1">
              <Button className="w-full">Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link to="/cart" className="inline-flex items-center text-secondary-600 hover:text-primary-600 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Cart
          </Link>
          <h1 className="text-3xl font-bold text-secondary-900">Checkout</h1>
        </div>

        {/* Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            {['shipping', 'payment'].map((s, i) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step === s
                      ? 'bg-primary-600 text-white'
                      : i < ['shipping', 'payment'].indexOf(step)
                      ? 'bg-success-500 text-white'
                      : 'bg-secondary-200 text-secondary-500'
                  }`}
                >
                  {i + 1}
                </div>
                <span className={`ml-2 text-sm font-medium ${
                  step === s ? 'text-secondary-900' : 'text-secondary-500'
                }`}>
                  {s === 'shipping' ? 'Shipping' : 'Payment'}
                </span>
                {i < 1 && (
                  <div className="w-12 sm:w-24 h-0.5 bg-secondary-200 mx-4" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            {step === 'shipping' && (
              <form onSubmit={handleShippingSubmit} className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-secondary-900 mb-6">Shipping Information</h2>

                <div className="grid gap-6">
                  <Input
                    label="Full Name"
                    value={shippingForm.fullName}
                    onChange={(e) => setShippingForm({ ...shippingForm, fullName: e.target.value })}
                    required
                    placeholder="John Doe"
                  />

                  <Input
                    label="Address"
                    value={shippingForm.address}
                    onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                    required
                    placeholder="123 Main St"
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="City"
                      value={shippingForm.city}
                      onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                      required
                    />
                    <Input
                      label="State"
                      value={shippingForm.state}
                      onChange={(e) => setShippingForm({ ...shippingForm, state: e.target.value })}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Postal Code"
                      value={shippingForm.postalCode}
                      onChange={(e) => setShippingForm({ ...shippingForm, postalCode: e.target.value })}
                      required
                    />
                    <Input
                      label="Phone"
                      type="tel"
                      value={shippingForm.phone}
                      onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                      placeholder="(555) 555-5555"
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Continue to Payment
                  </Button>
                </div>
              </form>
            )}

            {step === 'payment' && (
              <form onSubmit={handlePaymentSubmit} className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-secondary-900 mb-6">Payment Method</h2>

                <div className="space-y-4 mb-6">
                  <label
                    className={`block p-4 border rounded-lg cursor-pointer transition-colors ${
                      paymentMethod === 'card' ? 'border-primary-600 bg-primary-50' : 'border-secondary-300'
                    }`}
                  >
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name="payment"
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                        className="mr-3"
                      />
                      <CreditCard className="w-5 h-5 mr-2 text-secondary-600" />
                      <span className="font-medium">Credit Card</span>
                    </div>
                  </label>

                  <label
                    className={`block p-4 border rounded-lg cursor-pointer transition-colors ${
                      paymentMethod === 'paypal' ? 'border-primary-600 bg-primary-50' : 'border-secondary-300'
                    }`}
                  >
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name="payment"
                        value="paypal"
                        checked={paymentMethod === 'paypal'}
                        onChange={() => setPaymentMethod('paypal')}
                        className="mr-3"
                      />
                      <span className="font-medium">PayPal</span>
                    </div>
                  </label>
                </div>

                {/* Card Fields */}
                {paymentMethod === 'card' && (
                  <div className="space-y-4 mb-6">
                    <Input label="Card Number" placeholder="1234 5678 9012 3456" />
                    <div className="grid grid-cols-2 gap-4">
                      <Input label="Expiry Date" placeholder="MM/YY" />
                      <Input label="CVV" placeholder="123" />
                    </div>
                    <Input label="Name on Card" placeholder="John Doe" />
                  </div>
                )}

                <div className="flex items-center gap-2 text-sm text-secondary-600 mb-6">
                  <Lock className="w-4 h-4" />
                  Your payment information is secure and encrypted
                </div>

                <Button type="submit" size="lg" className="w-full" loading={loading}>
                  Place Order - ${total.toFixed(2)}
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  className="w-full mt-4"
                  onClick={() => setStep('shipping')}
                >
                  Back to Shipping
                </Button>
              </form>
            )}
          </div>

          {/* Order Summary */}
          <div className="mt-8 lg:mt-0">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              <h2 className="text-lg font-bold text-secondary-900 mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-secondary-100 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.product?.images[0] || 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=100'}
                        alt={item.product?.name || ''}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-secondary-900 line-clamp-1">
                        {item.product?.name}
                      </p>
                      <p className="text-sm text-secondary-500">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-medium text-secondary-900">
                      ${((item.product?.price || 0) * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-secondary-600">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-secondary-600">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-secondary-600">
                  <span>Shipping</span>
                  {shipping === 0 ? (
                    <span className="text-success-600">Free</span>
                  ) : (
                    <span>${shipping.toFixed(2)}</span>
                  )}
                </div>
                <hr className="border-secondary-200" />
                <div className="flex justify-between text-lg font-bold text-secondary-900">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
