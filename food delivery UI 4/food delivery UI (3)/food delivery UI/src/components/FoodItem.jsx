import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

export default function FoodItem({ item, restaurant, index }) {
  const { addItem, removeItem, items } = useCart();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const cartItem = items.find((i) => i.id === item.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const defaultImage = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500';
  const image = item.imageUrl || item.image || defaultImage;

  const handleAdd = () => {
    setIsAdding(true);
    setTimeout(() => setIsAdding(false), 300);
    addItem({ ...item, restaurant: { id: restaurant.id, name: restaurant.name } });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="flex items-center justify-between p-8 bg-white dark:bg-dark-card rounded-[40px] border border-gray-100 dark:border-slate-800 gap-8 group"
    >
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-4 h-4 border-2 border-brand-green flex items-center justify-center">
            <div className="w-2 h-2 bg-brand-green rounded-full" />
          </div>
        </div>
        <h4 className="text-2xl font-black text-gray-900 dark:text-white group-hover:text-brand-orange transition-colors">
          {item.name}
        </h4>
        <p className="text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">
          {item.description}
        </p>
        <div className="mt-4 text-2xl font-black text-brand-green">
          ₹{Number(item.price).toFixed(0)}
        </div>
      </div>

      <div className="relative">
        {/* Image placeholder */}
        <div className={`absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 rounded-3xl ${imageLoaded ? 'opacity-0' : 'opacity-100'} transition-opacity duration-500`} />
        
        <motion.img
          initial={{ scale: 1.1, rotate: 2, filter: 'blur(4px)' }}
          animate={{ 
            scale: imageLoaded ? 1 : 1.1, 
            rotate: imageLoaded ? 0 : 2, 
            filter: imageLoaded ? 'blur(0px)' : 'blur(4px)'
          }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          src={image}
          alt={item.name}
          className="w-40 h-40 rounded-3xl object-cover shadow-lg"
          onLoad={() => setImageLoaded(true)}
        />

        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2">
          <AnimatePresence mode="wait">
            {quantity > 0 ? (
              <motion.div
                key="counter"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="flex items-center gap-4 bg-white dark:bg-dark-card rounded-2xl shadow-lg px-4 py-2 border border-slate-100 dark:border-slate-700"
              >
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => removeItem(item.id)}
                  className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-red-100 dark:hover:bg-red-900/20 hover:text-red-500 transition-colors"
                >
                  <Minus size={18} />
                </motion.button>
                <motion.span
                  key={quantity}
                  initial={{ scale: 1.3, y: -5 }}
                  animate={{ scale: 1, y: 0 }}
                  className="font-black text-lg text-slate-900 dark:text-white w-6 text-center"
                >
                  {quantity}
                </motion.span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleAdd}
                  className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-white hover:bg-orange-600 transition-colors"
                >
                  <Plus size={18} />
                </motion.button>
              </motion.div>
            ) : (
              <motion.button
                key="add"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAdd}
                className="bg-brand-green text-white px-8 py-3 rounded-2xl font-black shadow-lg hover:shadow-xl hover:shadow-brand-green/30 transition-all flex items-center gap-2"
              >
                {isAdding ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
                  >
                    <Plus size={20} />
                  </motion.div>
                ) : (
                  <>
                    <Plus size={20} />
                    ADD
                  </>
                )}
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
