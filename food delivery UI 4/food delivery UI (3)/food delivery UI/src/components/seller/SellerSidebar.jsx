import { NavLink } from 'react-router-dom';

const links = [
  { label: 'Dashboard', to: '/seller/dashboard' },
  { label: 'Manage Restaurants', to: '/seller/manage-restaurants' },
  { label: 'Add Food', to: '/seller/add-food' },
  { label: 'Manage Foods', to: '/seller/manage-food' },
  { label: 'Orders', to: '/seller/orders' },
  { label: 'Restaurant Settings', to: '/seller/restaurant-settings' },
  { label: 'Profile', to: '/seller/profile' },
];

export default function SellerSidebar() {
  return (
    <aside className="seller-sidebar relative w-72 min-h-screen border-r border-slate-800 bg-slate-950 p-6 text-slate-200">
      <div className="mb-10 flex items-center gap-3">
        <div className="h-12 w-12 rounded-3xl bg-gradient-to-br from-orange-500 to-rose-500 shadow-glow" />
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Seller Panel</p>
          <h2 className="text-xl font-semibold">Vendor Control</h2>
        </div>
      </div>

      <nav className="space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `block rounded-3xl px-4 py-3 text-sm font-medium transition ${
                isActive ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-slate-950 shadow-soft' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
