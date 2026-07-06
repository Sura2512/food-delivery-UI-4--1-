import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ArrowRight, CreditCard, ShieldCheck, Truck, Plus } from 'lucide-react';

export default function CartPage() {
  const { items, totalPrice } = useCart();
  const navigate = useNavigate();

  const checkout = () => {
    navigate('/checkout');
  };

  if (items.length === 0)
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center mt-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-dark-card p-12 md:p-20 rounded-[50px] shadow-[0_30px_100px_rgba(0,0,0,0.05)] dark:shadow-[0_30px_100px_rgba(0,0,0,0.2)] border border-gray-100 dark:border-slate-800/50 max-w-2xl mx-auto relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="relative z-10">
            <div className="w-40 h-40 bg-brand-orange/10 rounded-[48px] flex items-center justify-center mx-auto mb-10 group relative">
              <div className="absolute inset-0 bg-brand-orange/5 rounded-[48px] animate-ping opacity-20" />
              <ShoppingBag size={80} className="text-brand-orange group-hover:scale-110 transition-transform duration-700" />
            </div>
            <h2 className="text-4xl font-black text-gray-900 dark:text-white mb-4 tracking-tighter uppercase leading-none">Your cart is empty</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-12 font-bold uppercase text-[10px] tracking-[0.4em]">Looks like you haven't added anything to your cart yet.</p>
            <button 
              onClick={() => navigate('/')}
              className="w-full max-w-md mx-auto py-6 bg-brand-orange text-white font-black rounded-[24px] hover:bg-brand-orange/90 transition-all shadow-[0_20px_40px_rgba(252,128,25,0.25)] flex items-center justify-center gap-4 uppercase tracking-[0.2em] text-xs"
            >
              Start Exploring
              <ArrowRight size={20} />
            </button>
          </div>
        </motion.div>
      </div>
    );

  const deliveryFee = 40;
  const platformFee = 5;
  const totalAmount = totalPrice + deliveryFee + platformFee;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 mt-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16">
        <div>
          <div className="flex items-center gap-5 mb-4">
            <div className="w-14 h-14 bg-brand-orange rounded-[20px] flex items-center justify-center text-white shadow-[0_15px_30px_rgba(252,128,25,0.2)]">
                <ShoppingBag size={32} />
            </div>
            <h1 className="text-5xl font-black text-gray-900 dark:text-white tracking-tighter uppercase leading-none">Your Cart</h1>
          </div>
          <p className="text-gray-500 dark:text-gray-400 font-black uppercase text-[10px] tracking-[0.4em] ml-1">
            Review your selection of {items.length} premium items
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Cart Items List */}
        <div className="lg:col-span-7 space-y-8">
          <div className="bg-gray-50/50 dark:bg-dark-card/30 rounded-[50px] p-2 md:p-6 border border-gray-100 dark:border-slate-800/50">
            <AnimatePresence mode="popLayout">
              {items.map((i) => (
                <CartItem key={i.id} item={i} />
              ))}
            </AnimatePresence>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="pt-6"
          >
            <Link 
              to="/" 
              className="inline-flex items-center gap-4 text-brand-orange font-black uppercase text-[10px] tracking-[0.3em] hover:gap-6 transition-all group px-8 py-4 bg-brand-orange/5 rounded-2xl hover:bg-brand-orange/10"
            >
              <Plus size={16} strokeWidth={3} className="group-hover:rotate-90 transition-transform" />
              Add more items from menu
            </Link>
          </motion.div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-5">
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-dark-card rounded-[50px] p-10 md:p-12 shadow-[0_30px_80px_rgba(0,0,0,0.05)] dark:shadow-[0_30px_80px_rgba(0,0,0,0.2)] border border-gray-100 dark:border-slate-800/50 sticky top-32"
          >
            <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-10 tracking-tighter uppercase leading-none">Order Summary</h2>
            
            <div className="space-y-8 mb-12">
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-[0.2em]">Subtotal</span>
                <span className="text-xl font-black text-gray-800 dark:text-gray-100 tracking-tight italic">₹{totalPrice.toFixed(0)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-[0.2em] flex items-center gap-3">
                  Delivery <Truck size={16} className="text-brand-green" />
                </span>
                <span className="text-xl font-black text-brand-green tracking-tight italic">₹{deliveryFee.toFixed(0)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-[0.2em]">Fees</span>
                <span className="text-xl font-black text-gray-800 dark:text-gray-100 tracking-tight italic">₹{platformFee.toFixed(0)}</span>
              </div>
              
              <div className="h-px bg-gradient-to-r from-transparent via-gray-100 dark:via-slate-800 to-transparent my-10" />
              
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-[10px] font-black text-brand-orange uppercase tracking-[0.3em] block mb-1">Grand Total</span>
                  <span className="text-5xl font-black text-gray-900 dark:text-white tracking-tighter leading-none italic">₹{totalAmount.toFixed(0)}</span>
                </div>
                <div className="text-right">
                    <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 block">Inc. all taxes</span>
                </div>
              </div>
            </div>

            <button 
              onClick={checkout}
              className="w-full py-6 bg-brand-orange text-white font-black rounded-[24px] hover:bg-brand-orange/90 transition-all shadow-[0_20px_40px_rgba(252,128,25,0.25)] flex items-center justify-center gap-4 mb-8 group uppercase tracking-[0.2em] text-xs relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10">Checkout Now</span>
              <CreditCard size={20} className="relative z-10 group-hover:scale-110 transition-transform" />
            </button>

            <div className="space-y-5">
              <div className="flex items-center gap-5 p-5 bg-brand-green/5 rounded-[24px] border border-brand-green/10 group hover:bg-brand-green/10 transition-colors">
                <div className="w-10 h-10 bg-brand-green rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-green/20">
                    <ShieldCheck size={20} />
                </div>
                <div>
                    <span className="text-[10px] font-black text-brand-green uppercase tracking-[0.2em] block">Secure Checkout</span>
                    <span className="text-[9px] font-bold text-gray-400 dark:text-slate-500 uppercase">Encrypted payments</span>
                </div>
              </div>
              <div className="flex items-center gap-5 p-5 bg-blue-500/5 rounded-[24px] border border-blue-500/10 group hover:bg-blue-500/10 transition-colors">
                <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                    <Truck size={20} />
                </div>
                <div>
                    <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.2em] block">Express Delivery</span>
                    <span className="text-[9px] font-bold text-gray-400 dark:text-slate-500 uppercase">Arrives in 30 mins</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
