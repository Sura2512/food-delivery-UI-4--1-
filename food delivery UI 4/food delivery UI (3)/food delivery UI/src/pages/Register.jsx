import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import { User, Mail, Phone, Lock, ArrowRight, ShieldCheck, UserPlus } from "lucide-react";

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [role, setRole] = useState('BUYER'); // Default to buyer
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const { register } = useAuth();

  const validate = () => {
    const errs = {};
    if (!name) errs.name = "Name is required";
    if (!email && !mobile) errs.email = "Email or mobile is required";
    if (email && !/^[\w-.]+@[\w-]+\.[a-z]{2,}$/i.test(email)) errs.email = "Invalid email";
    if (mobile && !/^\d{10}$/.test(mobile)) errs.mobile = "Enter 10-digit mobile number";
    if (!password) errs.password = "Password is required";
    if (password && password !== confirm) errs.confirm = "Passwords do not match";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    setIsLoading(true);
    const res = await register({ name, email, mobile, password, role });
    setIsLoading(false);

    if (res.success) {
      navigate("/login");
    } else {
      setErrors({ form: res.message || "Registration failed" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-32 bg-gray-50 dark:bg-dark-bg transition-colors duration-500">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="bg-white dark:bg-dark-card p-12 md:p-16 rounded-[48px] shadow-2xl shadow-gray-200/50 dark:shadow-black/20 border border-gray-100 dark:border-slate-800">
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-brand-orange rounded-[28px] flex items-center justify-center mx-auto mb-6 text-white shadow-xl shadow-brand-orange/20 rotate-3 transition-transform duration-500">
              <UserPlus size={36} />
            </div>
            <h2 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter uppercase">Create Account</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-3 font-bold uppercase text-[10px] tracking-[0.3em]">Join our premium community</p>
          </div>

          <form onSubmit={submit} noValidate className="space-y-6">
            {errors.form && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-5 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 text-[10px] font-black rounded-2xl border border-red-100 dark:border-red-900/20 flex items-center gap-3 uppercase tracking-widest"
              >
                <ShieldCheck size={18} />
                {errors.form}
              </motion.div>
            )}

            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Full Name</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-orange transition-colors">
                  <User size={20} />
                </div>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full pl-14 pr-6 py-4 bg-gray-50 dark:bg-slate-800 border-2 rounded-[24px] outline-none transition-all font-bold text-gray-800 dark:text-dark-text ${
                    errors.name ? 'border-red-200 focus:border-red-500' : 'border-transparent focus:border-brand-orange focus:bg-white dark:focus:bg-dark-bg shadow-sm'
                  }`}
                />
              </div>
              {errors.name && <span className="text-[10px] font-black text-red-500 ml-2 uppercase tracking-widest">{errors.name}</span>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Email</label>
                <div className="relative group">
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-orange transition-colors">
                    <Mail size={18} />
                  </div>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full pl-14 pr-6 py-4 bg-gray-50 dark:bg-slate-800 border-2 rounded-[24px] outline-none transition-all font-bold text-gray-800 dark:text-dark-text ${
                      errors.email ? 'border-red-200 focus:border-red-500' : 'border-transparent focus:border-brand-orange focus:bg-white dark:focus:bg-dark-bg shadow-sm'
                    }`}
                  />
                </div>
                {errors.email && <span className="text-[10px] font-black text-red-500 ml-2 uppercase tracking-widest">{errors.email}</span>}
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Mobile</label>
                <div className="relative group">
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-orange transition-colors">
                    <Phone size={18} />
                  </div>
                  <input
                    type="text"
                    placeholder="1234567890"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className={`w-full pl-14 pr-6 py-4 bg-gray-50 dark:bg-slate-800 border-2 rounded-[24px] outline-none transition-all font-bold text-gray-800 dark:text-dark-text ${
                      errors.mobile ? 'border-red-200 focus:border-red-500' : 'border-transparent focus:border-brand-orange focus:bg-white dark:focus:bg-dark-bg shadow-sm'
                    }`}
                  />
                </div>
                {errors.mobile && <span className="text-[10px] font-black text-red-500 ml-2 uppercase tracking-widest">{errors.mobile}</span>}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Password</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-orange transition-colors">
                  <Lock size={20} />
                </div>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full pl-14 pr-6 py-4 bg-gray-50 dark:bg-slate-800 border-2 rounded-[24px] outline-none transition-all font-bold text-gray-800 dark:text-dark-text ${
                    errors.password ? 'border-red-200 focus:border-red-500' : 'border-transparent focus:border-brand-orange focus:bg-white dark:focus:bg-dark-bg shadow-sm'
                  }`}
                />
              </div>
              {errors.password && <span className="text-[10px] font-black text-red-500 ml-2 uppercase tracking-widest">{errors.password}</span>}
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Confirm Password</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-orange transition-colors">
                  <Lock size={20} />
                </div>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className={`w-full pl-14 pr-6 py-4 bg-gray-50 dark:bg-slate-800 border-2 rounded-[24px] outline-none transition-all font-bold text-gray-800 dark:text-dark-text ${
                    errors.confirm ? 'border-red-200 focus:border-red-500' : 'border-transparent focus:border-brand-orange focus:bg-white dark:focus:bg-dark-bg shadow-sm'
                  }`}
                />
              </div>
              {errors.confirm && <span className="text-[10px] font-black text-red-500 ml-2 uppercase tracking-widest">{errors.confirm}</span>}
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Account Type</label>
              <div className="relative group">
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full pl-6 pr-12 py-4 bg-gray-50 dark:bg-slate-800 border-2 border-transparent focus:border-brand-orange focus:bg-white dark:focus:bg-dark-bg rounded-[24px] outline-none transition-all text-gray-800 dark:text-dark-text font-black uppercase text-xs tracking-widest shadow-sm"
                >
                  <option value="BUYER">Buyer</option>
                  <option value="SELLER">Seller / Vendor</option>
                </select>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-5 bg-brand-orange text-white font-black rounded-2xl hover:bg-brand-orange/90 transition-all shadow-xl shadow-brand-orange/30 flex items-center justify-center gap-3 group disabled:opacity-70 disabled:cursor-not-allowed uppercase tracking-widest"
            >
              {isLoading ? 'CREATING ACCOUNT...' : 'REGISTER NOW'}
              {!isLoading && <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform duration-300" />}
            </button>
          </form>

          <div className="mt-12 pt-10 border-t border-gray-100 dark:border-slate-800 text-center">
            <p className="text-gray-500 dark:text-gray-400 text-[10px] font-black uppercase tracking-[0.1em]">
              Member already?{" "}
              <Link to="/login" className="text-brand-orange font-black hover:underline ml-1">
                SECURE LOGIN
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}