import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function SellerLogin() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const from = location.state?.from?.pathname || '/seller/dashboard';

  const validate = () => {
    const errs = {};
    if (!identifier) errs.identifier = 'Email or mobile is required';
    if (!password) errs.password = 'Password is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    const result = login(identifier, password, 'SELLER');
    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setErrors({ form: result.message });
    }
  };

  return (
    <div className="mx-auto max-w-xl rounded-[2rem] border border-slate-800 bg-slate-950/90 p-10 shadow-glow backdrop-blur-xl">
      <div className="mb-6 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-orange-300">Merchant login</p>
        <h1 className="mt-4 text-3xl font-semibold text-slate-100">Seller Dashboard Access</h1>
        <p className="mt-2 text-slate-400">Only registered restaurant sellers can sign in here.</p>
      </div>
      <form className="space-y-5" onSubmit={submit} noValidate>
        {errors.form && <div className="rounded-3xl border border-rose-500 bg-rose-500/10 p-3 text-sm text-rose-200">{errors.form}</div>}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-300">Email or mobile</label>
          <input
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-orange-400"
          />
          {errors.identifier && <p className="text-xs text-rose-400">{errors.identifier}</p>}
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-300">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-orange-400"
          />
          {errors.password && <p className="text-xs text-rose-400">{errors.password}</p>}
        </div>
        <button className="w-full rounded-3xl bg-gradient-to-r from-orange-500 to-rose-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.01]">
          Continue to Dashboard
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">
        Not registered yet?{' '}
        <Link to="/seller/register" className="font-semibold text-orange-300 hover:text-orange-100">
          Create seller account
        </Link>
      </p>
    </div>
  );
}
