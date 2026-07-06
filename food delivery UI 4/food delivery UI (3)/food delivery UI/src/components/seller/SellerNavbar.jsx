import { useAuth } from '../../context/AuthContext';

export default function SellerNavbar() {
  const { user, logout } = useAuth();

  return (
    <div className="seller-navbar flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-800 bg-slate-950/80 p-4 shadow-soft backdrop-blur-xl">
      <div>
        <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Vendor Dashboard</p>
        <h1 className="text-2xl font-semibold text-slate-100">Welcome back, {user?.name || 'Chef'}</h1>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={logout}
          className="rounded-2xl bg-slate-800 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-700"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
