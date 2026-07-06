import { useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Navigate } from 'react-router-dom';

const metrics = [
  { title: 'Total Orders', value: '256', accent: 'from-orange-500 to-rose-500' },
  { title: 'Total Revenue', value: '₹45.2K', accent: 'from-amber-500 to-orange-500' },
  { title: 'Active Restaurants', value: '18', accent: 'from-emerald-500 to-teal-500' },
  { title: 'Total Users', value: '1,245', accent: 'from-blue-500 to-indigo-500' },
];

const recentOrders = [
  { id: '#AD-1092', customer: 'Riya Sharma', restaurant: 'Urban Spice', status: 'Pending', total: '₹100.99' },
  { id: '#AD-1091', customer: 'Karan Patel', restaurant: 'Green Bowl', status: 'Preparing', total: '₹240.50' },
  { id: '#AD-1090', customer: 'Anita Das', restaurant: 'Burger Hub', status: 'Delivered', total: '₹260.20' },
  { id: '#AD-1089', customer: 'Vikram Singh', restaurant: 'Pizza Palace', status: 'Cancelled', total: '₹540.75' },
];

const sampleRestaurants = [
  { id: '1', name: 'Urban Spice', seller: 'Rajesh Kumar', isActive: true, rating: '4.5' },
  { id: '2', name: 'Green Bowl', seller: 'Priya Sharma', isActive: true, rating: '4.2' },
  { id: '3', name: 'Burger Hub', seller: 'Amit Patel', isActive: false, rating: '3.8' },
];

const sampleUsers = [
  { id: 'u1', name: 'Riya Sharma', email: 'riya@example.com', role: 'BUYER', isActive: true },
  { id: 'u2', name: 'Rajesh Kumar', email: 'rajesh@example.com', role: 'SELLER', isActive: true },
  { id: 'u3', name: 'Priya Sharma', email: 'priya@example.com', role: 'SELLER', isActive: true },
];

export default function Admin() {
  const { isAdmin, user } = useAuth();
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  const overview = useMemo(
    () => metrics.map((metric) => ({ ...metric })),
    []
  );

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      theme === 'dark' ? 'bg-slate-900' : 'bg-gray-50'
    }`}>
      <div className="container mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className={`text-4xl font-black uppercase tracking-tighter ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>Admin Dashboard</h1>
          <p className="text-slate-400 mt-2 font-bold uppercase text-[10px] tracking-[0.3em]">Manage your entire food delivery platform from here.</p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 mb-10">
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'restaurants', label: 'Restaurants' },
            { id: 'users', label: 'Users' },
            { id: 'orders', label: 'Orders' },
            { id: 'coupons', label: 'Coupons' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-2xl font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-lg'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="space-y-8">
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              <section className="grid gap-5 xl:grid-cols-2">
                <div className={`rounded-[2rem] border p-8 shadow-soft backdrop-blur-xl ${
                  theme === 'dark' ? 'border-slate-800 bg-slate-950/80' : 'border-gray-200 bg-white/80'
                }`}>
                  <p className="text-sm uppercase tracking-[0.35em] text-orange-500 font-black">Overview</p>
                  <h2 className={`mt-4 text-3xl font-black uppercase tracking-tight ${
                    theme === 'dark' ? 'text-slate-100' : 'text-gray-900'
                  }`}>Platform performance</h2>
                  <p className="mt-3 max-w-xl text-slate-400 font-bold text-sm italic">
                    Monitor all key platform metrics including total orders, revenue, and active restaurants.
                  </p>
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {overview.slice(0, 2).map((metric) => (
                      <div key={metric.title} className={`rounded-3xl border p-5 shadow-glow ${
                        theme === 'dark' ? 'border-slate-800 bg-slate-900/80' : 'border-gray-100 bg-gray-50'
                      }`}>
                        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400">{metric.title}</p>
                        <p className={`mt-4 text-4xl font-black italic tracking-tighter ${
                          theme === 'dark' ? 'text-slate-100' : 'text-gray-900'
                        }`}>{metric.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section className={`rounded-[2rem] border p-8 shadow-soft ${
                theme === 'dark' ? 'border-slate-800 bg-slate-950/80' : 'border-gray-200 bg-white'
              }`}>
                <h3 className={`text-2xl font-black uppercase tracking-tight mb-8 ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>Recent Orders</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-gray-100 dark:border-slate-800">
                        <th className="pb-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Order ID</th>
                        <th className="pb-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Customer</th>
                        <th className="pb-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Restaurant</th>
                        <th className="pb-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Status</th>
                        <th className="pb-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                      {recentOrders.map((order) => (
                        <tr key={order.id} className="group hover:bg-gray-50 dark:hover:bg-slate-900/50 transition-colors">
                          <td className="py-4 text-sm font-black text-brand-orange">{order.id}</td>
                          <td className={`py-4 text-sm font-bold ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>{order.customer}</td>
                          <td className={`py-4 text-sm font-bold ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>{order.restaurant}</td>
                          <td className="py-4">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                              order.status === 'Delivered' ? 'bg-green-500/10 text-green-500' :
                              order.status === 'Cancelled' ? 'bg-red-500/10 text-red-500' :
                              'bg-brand-orange/10 text-brand-orange'
                            }`}>
                              {order.status}
                            </span>
                          </td>
                          <td className={`py-4 text-sm font-black italic ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{order.total}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'restaurants' && (
            <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-soft backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4 mb-8">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-orange-300">Restaurants</p>
                  <h2 className="mt-2 text-3xl font-semibold text-slate-100">Manage all restaurants</h2>
                </div>
                <button className="rounded-3xl bg-gradient-to-r from-orange-500 to-rose-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.01]">
                  Add Restaurant
                </button>
              </div>
              <div className="space-y-4">
                {sampleRestaurants.map(restaurant => (
                  <div key={restaurant.id} className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 transition hover:border-orange-400">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-semibold text-slate-100">{restaurant.name}</h3>
                        <p className="text-sm text-slate-400 mt-1">Owner: {restaurant.seller} • Rating: {restaurant.rating}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`rounded-full px-4 py-1 text-xs font-semibold ${
                          restaurant.isActive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                        }`}>
                          {restaurant.isActive ? 'Active' : 'Inactive'}
                        </span>
                        <button className="rounded-xl bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-700">
                          Edit
                        </button>
                        <button className="rounded-xl bg-red-500/20 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/30">
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-soft backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4 mb-8">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-orange-300">Users</p>
                  <h2 className="mt-2 text-3xl font-semibold text-slate-100">Manage all users</h2>
                </div>
              </div>
              <div className="space-y-4">
                {sampleUsers.map(u => (
                  <div key={u.id} className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 transition hover:border-orange-400">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-semibold text-slate-100">{u.name}</h3>
                        <p className="text-sm text-slate-400 mt-1">{u.email} • {u.role}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`rounded-full px-4 py-1 text-xs font-semibold ${
                          u.isActive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                        }`}>
                          {u.isActive ? 'Active' : 'Inactive'}
                        </span>
                        <button className="rounded-xl bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-700">
                          Edit
                        </button>
                        <button className="rounded-xl bg-red-500/20 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/30">
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-soft backdrop-blur-xl">
              <div className="mb-8">
                <p className="text-sm uppercase tracking-[0.35em] text-orange-300">Orders</p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-100">View and manage all orders</h2>
              </div>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="rounded-3xl border border-slate-800 bg-slate-900/90 p-4 transition hover:border-orange-400">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm text-slate-400">{order.customer} • {order.restaurant}</p>
                        <h4 className="mt-2 text-lg font-semibold text-slate-100">{order.id}</h4>
                      </div>
                      <div className="flex items-center gap-3">
                        <select className="rounded-xl bg-slate-800 px-3 py-2 text-sm border border-slate-700 text-slate-100">
                          <option value={order.status}>{order.status}</option>
                          <option value="Pending">Pending</option>
                          <option value="Preparing">Preparing</option>
                          <option value="On the way">On the way</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                        <p className="text-slate-300 font-semibold">{order.total}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'coupons' && (
            <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-soft backdrop-blur-xl">
              <div className="mb-8">
                <p className="text-sm uppercase tracking-[0.35em] text-orange-300">Coupons</p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-100">Manage platform coupons</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 mb-8">
                <input type="text" placeholder="Coupon Code" className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-orange-400" />
                <input type="number" placeholder="Discount (%)" className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-orange-400" />
              </div>
              <button className="rounded-3xl bg-gradient-to-r from-orange-500 to-rose-500 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:scale-[1.01] mb-8">
                Add Coupon
              </button>
              <div className="space-y-4">
                {['WELCOME10 (10%)', 'SAVE20 (20%)', 'FREESHIP (Free Delivery)'].map((coupon, idx) => (
                  <div key={idx} className="rounded-3xl border border-slate-800 bg-slate-900/90 p-4 flex items-center justify-between">
                    <p className="text-slate-200 font-semibold">{coupon}</p>
                    <button className="text-red-400 text-sm font-semibold">Remove</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
