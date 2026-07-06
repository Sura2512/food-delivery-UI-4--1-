import { useAuth } from '../../context/AuthContext';

export default function SellerProfile() {
  const { user } = useAuth();

  return (
    <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-soft backdrop-blur-xl">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.35em] text-orange-300">Seller profile</p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-100">Account details</h2>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Personal</p>
          <div className="mt-6 space-y-4 text-slate-200">
            <div>
              <p className="text-sm text-slate-400">Name</p>
              <p className="mt-1 text-lg font-medium text-slate-100">{user?.name || 'Vendor'}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Email</p>
              <p className="mt-1 text-lg font-medium text-slate-100">{user?.email || 'not set'}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Phone</p>
              <p className="mt-1 text-lg font-medium text-slate-100">{user?.mobile || 'not set'}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Role</p>
              <p className="mt-1 inline-flex rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-200">{user?.role || 'SELLER'}</p>
            </div>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Actions</p>
          <div className="mt-6 space-y-4">
            <button className="w-full rounded-3xl bg-gradient-to-r from-orange-500 to-rose-500 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:scale-[1.01]">
              Update profile
            </button>
            <button className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-6 py-4 text-sm font-semibold text-slate-200 transition hover:border-orange-400">
              Change password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
