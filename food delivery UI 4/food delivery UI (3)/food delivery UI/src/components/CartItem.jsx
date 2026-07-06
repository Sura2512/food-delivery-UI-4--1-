import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import { Plus, Minus, Trash2 } from 'lucide-react';

export default function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCart();
  
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex items-center gap-6 p-6 bg-white dark:bg-dark-card/50 rounded-[32px] border border-gray-100 dark:border-slate-800/50 hover:shadow-[0_15px_30px_rgba(0,0,0,0.03)] dark:hover:shadow-[0_15px_30px_rgba(0,0,0,0.2)] transition-all duration-500 group relative overflow-hidden mb-4 last:mb-0"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/5 rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl group-hover:bg-brand-orange/10 transition-colors" />
      
      <div className="w-24 h-24 rounded-[24px] overflow-hidden flex-shrink-0 bg-gray-50 dark:bg-slate-800 shadow-xl relative z-10 group-hover:scale-105 transition-transform duration-500">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
      </div>
      
      <div className="flex-1 min-w-0 relative z-10">
        <div className="flex items-start justify-between gap-4 mb-3">
            <div>
                <h4 className="text-lg font-black text-gray-900 dark:text-white truncate tracking-tight group-hover:text-brand-orange transition-colors uppercase leading-none mb-1.5">{item.name}</h4>
                <p className="text-[10px] font-black text-gray-400 dark:text-slate-500 uppercase tracking-widest italic">Premium Item</p>
            </div>
            <motion.button 
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="p-2.5 text-gray-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-all" 
                onClick={() => removeItem(item.id)}
            >
                <Trash2 size={18} />
            </motion.button>
        </div>
        
        <div className="flex items-center justify-between mt-6">
          <div className="flex items-center gap-5 bg-gray-50 dark:bg-slate-800/80 rounded-[18px] px-4 py-2 border border-gray-100 dark:border-slate-700/50 shadow-inner">
            <motion.button 
              whileTap={{ scale: 0.8 }}
              onClick={() => updateQuantity(item.id, -1)}
              className="p-1 text-gray-400 hover:text-brand-orange transition-colors"
            >
              <Minus size={18} strokeWidth={3} />
            </motion.button>
            <span className="text-base font-black text-gray-800 dark:text-gray-100 min-w-[24px] text-center">{item.quantity}</span>
            <motion.button 
              whileTap={{ scale: 0.8 }}
              onClick={() => updateQuantity(item.id, 1)}
              className="p-1 text-gray-400 hover:text-brand-orange transition-colors"
            >
              <Plus size={18} strokeWidth={3} />
            </motion.button>
          </div>
          <div className="text-right">
            <p className="text-[9px] font-black text-brand-orange uppercase tracking-[0.2em] mb-0.5 opacity-70">Price</p>
            <span className="text-2xl font-black text-gray-900 dark:text-white tracking-tighter italic">₹{(item.price * item.quantity).toFixed(0)}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
