import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, Users, ShoppingCart, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { getProducts, getAllOrders, executeSQL } from '../../lib/api';
import { Loading } from '../../components/ui/Loading';
import { OrderStatusBadge } from '../../components/ui/Badge';
import type { Product, Order } from '../../types';

export function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsData, ordersData] = await Promise.all([
          getProducts({ limit: 100 }),
          getAllOrders(),
        ]);
        setProducts(productsData);
        setOrders(ordersData);

        // Calculate stats
        const activeProducts = productsData.filter(p => p.active);
        setTotalProducts(activeProducts.length);

        const revenue = ordersData
          .filter(o => o.payment_status === 'paid' || o.status !== 'cancelled')
          .reduce((sum, o) => sum + o.total, 0);
        setTotalRevenue(revenue);

        // Get user count
        const { count } = await executeSQL('SELECT COUNT(*) as count FROM profiles');
        setTotalUsers(count || 0);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loading text="Loading dashboard..." />;

  const recentOrders = orders.slice(0, 5);
  const lowStockProducts = products.filter(p => p.quantity < 10 && p.active).slice(0, 5);

  return (
    <div className="min-h-screen bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-secondary-900">Admin Dashboard</h1>
          <p className="mt-2 text-secondary-600">Manage your store and view analytics</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-secondary-500 text-sm">Total Products</p>
                <p className="text-3xl font-bold text-secondary-900">{totalProducts}</p>
              </div>
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-primary-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-secondary-500 text-sm">Total Orders</p>
                <p className="text-3xl font-bold text-secondary-900">{orders.length}</p>
              </div>
              <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center">
                <ShoppingCart className="w-6 h-6 text-success-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-secondary-500 text-sm">Total Revenue</p>
                <p className="text-3xl font-bold text-secondary-900">${totalRevenue.toFixed(0)}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-secondary-500 text-sm">Total Users</p>
                <p className="text-3xl font-bold text-secondary-900">{totalUsers}</p>
              </div>
              <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-warning-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-secondary-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-secondary-900">Recent Orders</h2>
                <Link
                  to="/admin/orders"
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  View all
                </Link>
              </div>
            </div>
            <div className="divide-y divide-secondary-100">
              {recentOrders.length > 0 ? (
                recentOrders.map((order) => (
                  <div key={order.id} className="p-4 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-secondary-900">{order.order_number}</p>
                      <p className="text-sm text-secondary-500">
                        {new Date(order.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <OrderStatusBadge status={order.status} />
                      <span className="font-medium text-secondary-900">
                        ${order.total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="p-4 text-secondary-500 text-center">No orders yet</p>
              )}
            </div>
          </div>

          {/* Low Stock Products */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-secondary-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-secondary-900">Low Stock Alert</h2>
                <Link
                  to="/admin/products"
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  Manage products
                </Link>
              </div>
            </div>
            <div className="divide-y divide-secondary-100">
              {lowStockProducts.length > 0 ? (
                lowStockProducts.map((product) => (
                  <div key={product.id} className="p-4 flex items-center gap-4">
                    <div className="w-12 h-12 bg-secondary-100 rounded-lg overflow-hidden">
                      <img
                        src={product.images[0] || 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=200'}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-secondary-900 line-clamp-1">{product.name}</p>
                      <p className="text-sm text-secondary-500">${product.price.toFixed(2)}</p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                          product.quantity === 0
                            ? 'bg-error-100 text-error-700'
                            : 'bg-warning-100 text-warning-700'
                        }`}
                      >
                        {product.quantity === 0 ? (
                          <>
                            <ArrowDownRight className="w-3 h-3 mr-1" />
                            Out of stock
                          </>
                        ) : (
                          <>
                            <ArrowUpRight className="w-3 h-3 mr-1" />
                            {product.quantity} left
                          </>
                        )}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="p-4 text-secondary-500 text-center">All products are well stocked</p>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/admin/products/new"
            className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Package className="w-6 h-6 text-primary-600" />
            </div>
            <p className="font-medium text-secondary-900">Add Product</p>
          </Link>
          <Link
            to="/admin/products"
            className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Package className="w-6 h-6 text-success-600" />
            </div>
            <p className="font-medium text-secondary-900">Manage Products</p>
          </Link>
          <Link
            to="/admin/orders"
            className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <ShoppingCart className="w-6 h-6 text-warning-600" />
            </div>
            <p className="font-medium text-secondary-900">Manage Orders</p>
          </Link>
          <Link
            to="/admin/users"
            className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <p className="font-medium text-secondary-900">View Users</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
