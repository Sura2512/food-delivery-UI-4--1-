import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function SellerRegister() {
  const [name, setName] = useState('');
  const [restaurantName, setRestaurantName] = useState('');
  const [restaurantAddress, setRestaurantAddress] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { registerSeller } = useAuth();

  const validate = () => {
    const errs = {};
    if (!name) errs.name = 'Owner name is required';
    if (!restaurantName) errs.restaurantName = 'Restaurant name is required';
    if (!restaurantAddress) errs.restaurantAddress = 'Restaurant address is required';
    if (!email && !mobile) errs.email = 'Email or mobile is required';
    if (email && !/^[\w-.]+@[\w-]+\.[a-z]{2,}$/i.test(email)) errs.email = 'Enter valid email';
    if (mobile && !/^\d{10}$/.test(mobile)) errs.mobile = 'Enter 10-digit mobile number';
    if (!password) errs.password = 'Password is required';
    if (password !== confirm) errs.confirm = 'Passwords do not match';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    const result = await registerSeller({
      name,
      email,
      mobile,
      password,
      restaurantName,
      restaurantAddress,
    });
    if (result.success) {
      navigate('/seller/login');
    } else {
      setErrors({ form: result.message });
    }
  };

  return (
    <div className="mx-auto max-w-2xl rounded-[2rem] border border-slate-800 bg-slate-950/90 p-10 shadow-glow backdrop-blur-xl">
      <div className="mb-6 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-orange-300">Vendor onboarding</p>
        <h1 className="mt-4 text-3xl font-semibold text-slate-100">Register your restaurant</h1>
        <p className="mt-2 text-slate-400">Create a seller account to manage menus, orders, and restaurant settings.</p>
      </div>
      <form className="grid gap-4" onSubmit={submit} noValidate>
        {errors.form && <div className="rounded-3xl border border-rose-500 bg-rose-500/10 p-3 text-sm text-rose-200">{errors.form}</div>}
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm text-slate-300">
            Owner Name
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-orange-400"
            />
            {errors.name && <span className="text-xs text-rose-400">{errors.name}</span>}
          </label>
          <label className="flex flex-col gap-2 text-sm text-slate-300">
            Restaurant Name
            <input
              type="text"
              value={restaurantName}
              onChange={(e) => setRestaurantName(e.target.value)}
              className="rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-orange-400"
            />
            {errors.restaurantName && <span className="text-xs text-rose-400">{errors.restaurantName}</span>}
          </label>
        </div>
        <label className="flex flex-col gap-2 text-sm text-slate-300">
          Restaurant Address
          <input
            type="text"
            value={restaurantAddress}
            onChange={(e) => setRestaurantAddress(e.target.value)}
            className="rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-orange-400"
          />
          {errors.restaurantAddress && <span className="text-xs text-rose-400">{errors.restaurantAddress}</span>}
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm text-slate-300">
            Email address
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-orange-400"
            />
            {errors.email && <span className="text-xs text-rose-400">{errors.email}</span>}
          </label>
          <label className="flex flex-col gap-2 text-sm text-slate-300">
            Phone number
            <input
              type="text"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-orange-400"
            />
            {errors.mobile && <span className="text-xs text-rose-400">{errors.mobile}</span>}
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm text-slate-300">
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-orange-400"
            />
            {errors.password && <span className="text-xs text-rose-400">{errors.password}</span>}
          </label>
          <label className="flex flex-col gap-2 text-sm text-slate-300">
            Confirm password
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-orange-400"
            />
            {errors.confirm && <span className="text-xs text-rose-400">{errors.confirm}</span>}
          </label>
        </div>
        <button className="rounded-3xl bg-gradient-to-r from-orange-500 to-rose-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.01]">
          Register seller account
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">
        Already a partner?{' '}
        <Link to="/seller/login" className="font-semibold text-orange-300 hover:text-orange-100">
          Sign in here
        </Link>
      </p>
    </div>
  );
}
