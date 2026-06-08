import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, ChevronRight, Clock, ShoppingBag } from 'lucide-react';
import { getOrders } from '../lib/api';
import { OrderStatusBadge } from '../components/ui/Badge';
import { Loading } from '../components/ui/Loading';
import { useAuth } from '../context/AuthContext';
import type { Order } from '../types';

export function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getOrders();
        setOrders(data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <Loading text="Loading orders..." />;

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-secondary-600">Please sign in to view your orders</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-secondary-50">
        <div className="text-center">
          <div className="w-20 h-20 bg-secondary-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-10 h-10 text-secondary-400" />
          </div>
          <h2 className="text-2xl font-bold text-secondary-900 mb-2">No orders yet</h2>
          <p className="text-secondary-600 mb-8">
            Start shopping to see your orders here.
          </p>
          <Link to="/products">
            <button className="px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors">
              Start Shopping
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-secondary-900 mb-8">My Orders</h1>

        <div className="space-y-4">
          {orders.map((order) => (
            <Link
              key={order.id}
              to={`/orders/${order.id}`}
              className="block bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                      <ShoppingBag className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-secondary-900">{order.order_number}</p>
                      <p className="text-sm text-secondary-500">
                        {new Date(order.created_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="hidden md:block">
                    <OrderStatusBadge status={order.status} />
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-secondary-900">
                      ${order.total.toFixed(2)}
                    </p>
                    <p className="text-sm text-secondary-500">
                      {order.items?.length || 0} items
                    </p>
                  </div>

                  <ChevronRight className="w-5 h-5 text-secondary-400" />
                </div>

                {/* Mobile Status */}
                <div className="mt-4 md:hidden flex items-center gap-2">
                  <OrderStatusBadge status={order.status} />
                  {order.status === 'shipped' && (
                    <span className="text-xs text-secondary-500 flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      Est. delivery: 3-5 days
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
