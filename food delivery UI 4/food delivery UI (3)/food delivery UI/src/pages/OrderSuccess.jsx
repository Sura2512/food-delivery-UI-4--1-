import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Package, Truck, ArrowRight, Home, CreditCard } from 'lucide-react';

export default function OrderSuccess() {
  const location = useLocation();
  const { order, items = [], totalPrice = 0, payment = {}, coupon = '' } = location.state || {};

  const getPaymentMethodDisplay = (method) => {
    switch (method) {
      case 'upi':
        return 'UPI';
      case 'cod':
        return 'Cash on Delivery';
      default:
        return method?.toUpperCase() || 'Unknown';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-24 mt-20 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-dark-card p-12 md:p-20 rounded-[60px] shadow-[0_40px_100px_rgba(0,0,0,0.08)] dark:shadow-[0_40px_100px_rgba(0,0,0,0.3)] border border-gray-100 dark:border-slate-800/50 relative overflow-hidden"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-2 bg-gradient-to-r from-transparent via-brand-orange to-transparent" />
        
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 15, delay: 0.2 }}
          className="w-32 h-32 bg-brand-orange/10 rounded-[40px] flex items-center justify-center mx-auto mb-10 text-brand-orange relative"
        >
          <div className="absolute inset-0 bg-brand-orange/5 rounded-[40px] animate-ping opacity-20" />
          <CheckCircle size={64} className="relative z-10" />
        </motion.div>

        <h1 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter uppercase mb-6 leading-none">Order Placed!</h1>
        <p className="text-gray-500 dark:text-slate-500 font-black uppercase text-[10px] tracking-[0.5em] mb-16">Your delicious meal is being prepared with love</p>

        {order?.orderNumber && (
          <div className="mb-8 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl inline-block">
            <p className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-widest">Order Number</p>
            <p className="text-xl font-black text-slate-900 dark:text-white">{order.orderNumber}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-left mb-16">
          <div className="bg-gray-50 dark:bg-slate-800/50 p-10 rounded-[40px] border border-gray-100 dark:border-slate-700/50">
            <h3 className="text-xs font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-8 flex items-center gap-3">
              <Package size={18} /> Order Summary
            </h3>
            <div className="space-y-4">
              {items.map((i) => (
                <div key={i.id} className="flex justify-between items-center gap-4">
                  <span className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-tight truncate flex-1">{i.name} <span className="text-brand-orange ml-1">x{i.quantity}</span></span>
                  <span className="text-sm font-black text-gray-900 dark:text-white italic">₹{(i.price * i.quantity).toFixed(0)}</span>
                </div>
              ))}
              <div className="h-px bg-gray-200 dark:bg-slate-700 my-6" />
              <div className="flex justify-between items-center">
                <span className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-widest">Grand Total</span>
                <span className="text-2xl font-black text-brand-orange italic">₹{totalPrice.toFixed(0)}</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-slate-800/50 p-10 rounded-[40px] border border-gray-100 dark:border-slate-700/50">
            <h3 className="text-xs font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-8 flex items-center gap-3">
              <CreditCard size={18} /> Payment Info
            </h3>
            <div className="space-y-6">
              <div>
                <p className="text-[10px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-2">Method</p>
                <p className="text-sm font-black text-gray-800 dark:text-white uppercase tracking-tight">
                  {getPaymentMethodDisplay(payment.method)}
                </p>
              </div>
              {payment.upiId && (
                <div>
                  <p className="text-[10px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-2">UPI Identifier</p>
                  <p className="text-sm font-bold text-gray-800 dark:text-white italic">{payment.upiId}</p>
                </div>
              )}
              {coupon && (
                <div>
                  <p className="text-[10px] font-black text-brand-green uppercase tracking-widest mb-2">Applied Coupon</p>
                  <p className="text-sm font-black text-brand-green uppercase tracking-tight">{coupon}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <Link 
            to="/" 
            className="px-12 py-6 bg-brand-orange text-white font-black rounded-[24px] hover:bg-brand-orange/90 transition-all shadow-[0_20px_40px_rgba(252,128,25,0.25)] flex items-center justify-center gap-4 uppercase tracking-[0.2em] text-xs group"
          >
            <Home size={18} />
            Back to Home
          </Link>
          <Link 
            to="/my-orders" 
            className="px-12 py-6 bg-white dark:bg-slate-800 text-gray-900 dark:text-white font-black rounded-[24px] border-2 border-gray-100 dark:border-slate-700 hover:border-brand-orange transition-all flex items-center justify-center gap-4 uppercase tracking-[0.2em] text-xs group"
          >
            View Orders
            <Truck size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
