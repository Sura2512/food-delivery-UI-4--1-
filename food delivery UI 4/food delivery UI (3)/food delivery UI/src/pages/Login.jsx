import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight, ShieldCheck, User } from "lucide-react";

export default function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const { login } = useAuth();

  const from = location.state?.from?.pathname || "/";

  const validate = () => {
    const errs = {};
    if (!identifier) {
      errs.identifier = "Email or mobile is required";
    } else if (
        !/^[\w-.]+@[\w-]+\.[a-z]{2,}$/i.test(identifier) &&
        !/^\d{10}$/.test(identifier)
    ) {
      errs.identifier = "Enter valid email or 10-digit mobile";
    }
    if (!password) {
      errs.password = "Password is required";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    setIsLoading(true);
    const res = await login(identifier, password);
    setIsLoading(false);

    if (res.success) {
      navigate(from, { replace: true });
    } else {
      setErrors({ form: res.message || "Login failed" });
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
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-brand-orange rounded-[28px] flex items-center justify-center mx-auto mb-6 text-white shadow-xl shadow-brand-orange/20 rotate-3 group-hover:rotate-0 transition-transform duration-500">
              <User size={36} />
            </div>
            <h2 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter uppercase">Welcome Back</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-3 font-bold uppercase text-[10px] tracking-[0.3em]">Login to your premium account</p>
          </div>

          <form onSubmit={submit} noValidate className="space-y-8">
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
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Email or Mobile</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-orange transition-colors">
                  <Mail size={20} />
                </div>
                <input
                  type="text"
                  placeholder="name@example.com"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className={`w-full pl-14 pr-6 py-5 bg-gray-50 dark:bg-slate-800 border-2 rounded-[24px] outline-none transition-all font-bold text-gray-800 dark:text-dark-text ${
                    errors.identifier ? 'border-red-200 focus:border-red-500' : 'border-transparent focus:border-brand-orange focus:bg-white dark:focus:bg-dark-bg shadow-sm'
                  }`}
                />
              </div>
              {errors.identifier && (
                <span className="text-[10px] font-black text-red-500 ml-2 uppercase tracking-widest">{errors.identifier}</span>
              )}
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center ml-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Secret Key</label>
                <Link to="/forgot-password" size={18} className="text-[10px] font-black text-brand-orange hover:underline uppercase tracking-widest">
                  Reset?
                </Link>
              </div>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-orange transition-colors">
                  <Lock size={20} />
                </div>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full pl-14 pr-6 py-5 bg-gray-50 dark:bg-slate-800 border-2 rounded-[24px] outline-none transition-all font-bold text-gray-800 dark:text-dark-text ${
                    errors.password ? 'border-red-200 focus:border-red-500' : 'border-transparent focus:border-brand-orange focus:bg-white dark:focus:bg-dark-bg shadow-sm'
                  }`}
                />
              </div>
              {errors.password && (
                <span className="text-[10px] font-black text-red-500 ml-2 uppercase tracking-widest">{errors.password}</span>
              )}
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-5 bg-brand-orange text-white font-black rounded-2xl hover:bg-brand-orange/90 transition-all shadow-xl shadow-brand-orange/30 flex items-center justify-center gap-3 group disabled:opacity-70 disabled:cursor-not-allowed uppercase tracking-widest"
            >
              {isLoading ? 'AUTHENTICATING...' : 'SECURE LOGIN'}
              {!isLoading && <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform duration-300" />}
            </button>
          </form>

          <div className="mt-12 pt-10 border-t border-gray-100 dark:border-slate-800 text-center">
            <p className="text-gray-500 dark:text-gray-400 text-[10px] font-black uppercase tracking-[0.1em]">
              New to BlinkBite?{" "}
              <Link to="/register" className="text-brand-orange font-black hover:underline ml-1">
                CREATE ACCOUNT
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}