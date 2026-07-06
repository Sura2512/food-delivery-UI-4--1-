import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock, Heart, Plus } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function RestaurantCard({ restaurant, selectedCategory, index }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addItem } = useCart();
  const menu = restaurant.menu || [];
  
  // Filter menu items based on selected category
  const getFilteredMenu = () => {
    if (selectedCategory === 'all') return menu.slice(0, 3);
    
    const cat = selectedCategory.toLowerCase();
    return menu.filter(item => {
      const itemName = (item.name || '').toLowerCase();
      if (cat === 'veg') {
        return !itemName.includes('chicken') && !itemName.includes('mutton') && !itemName.includes('fish') && !itemName.includes('egg') && !itemName.includes('pork') && !itemName.includes('beef');
      }
      if (cat === 'non-veg') {
        return itemName.includes('chicken') || itemName.includes('mutton') || itemName.includes('fish') || itemName.includes('egg') || itemName.includes('pork') || itemName.includes('beef');
      }
      return itemName.includes(cat.replace('-', ' '));
    }).slice(0, 3);
  };
  
  const filteredMenu = getFilteredMenu();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group bg-white dark:bg-dark-card rounded-[40px] overflow-hidden shadow-premium hover:shadow-[0_30px_60px_rgba(252,128,25,0.15)] transition-all duration-300 border border-slate-100 dark:border-slate-800 relative"
    >
      <Link to={`/restaurant/${restaurant.id}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden">
          {/* Image placeholder */}
          <div className={`absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 ${imageLoaded ? 'opacity-0' : 'opacity-100'} transition-opacity duration-500`} />
          
          <motion.img
            initial={{ scale: 1.08, filter: 'blur(8px)' }}
            animate={{ scale: imageLoaded ? 1 : 1.08, filter: imageLoaded ? 'blur(0px)' : 'blur(8px)' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            whileHover={{ scale: 1.1 }}
            src={restaurant.image || 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80'}
            alt={restaurant.name}
            className="w-full h-full object-cover transition-transform duration-700"
            onLoad={() => setImageLoaded(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
          
          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsFavorite(!isFavorite);
            }}
            className="absolute top-5 right-5 z-20"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: isFavorite ? 10 : -10 }}
              whileTap={{ scale: 0.9 }}
              className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm transition-all duration-300 ${
                isFavorite
                  ? 'bg-red-500 text-white scale-110'
                  : 'bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700'
              }`}
            >
              <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
            </motion.div>
          </button>

          {/* Offer Badge */}
          <div className="absolute top-5 left-5 z-10">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-brand-orange text-white px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-[0.2em] shadow-lg shadow-brand-orange/40"
            >
              60% OFF UPTO ₹120
            </motion.div>
          </div>

          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between z-10">
            <div className="flex items-center gap-2.5">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-brand-green px-4 py-2 rounded-xl flex items-center gap-2 shadow-lg border border-white/10"
              >
                <Star size={16} className="text-white fill-white" />
                <span className="text-sm font-black text-white">{restaurant.rating || '4.5'}</span>
              </motion.div>
              <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl flex items-center gap-2 border border-white/20 shadow-lg">
                <Clock size={16} className="text-white" />
                <span className="text-xs font-black text-white uppercase">{restaurant.deliveryTime || '30-40 min'}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-7">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white group-hover:text-brand-orange transition-colors line-clamp-1 leading-tight">
              {restaurant.name}
            </h3>
          </div>
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 line-clamp-1 mb-5 italic">
            {restaurant.cuisine || 'Multi-cuisine, Fast Food, Desserts'}
          </p>
          
          {/* Popular Items */}
          {filteredMenu.length > 0 && (
            <div className="mb-5 space-y-3">
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-wider">POPULAR ITEMS</p>
              {filteredMenu.map((item, idx) => (
                <motion.div
                  key={item.id || idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 px-4 py-3 rounded-2xl group/item"
                >
                  <div className="flex-1 min-w-0 mr-3">
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate block">
                      {item.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-brand-green whitespace-nowrap">
                      ₹{item.price || '150'}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.1, backgroundColor: 'rgb(34 197 94)' }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.preventDefault();
                        addItem({ ...item, restaurant: { id: restaurant.id, name: restaurant.name } });
                      }}
                      className="w-8 h-8 bg-brand-orange text-white rounded-full flex items-center justify-center flex-shrink-0 transition-colors"
                    >
                      <Plus size={16} />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
          
          <div className="pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-brand-green relative">
                <div className="absolute inset-0 bg-brand-green rounded-full animate-ping opacity-40" />
              </div>
              <span className="text-[11px] font-black text-brand-green uppercase tracking-[0.3em]">
                Free Delivery
              </span>
            </div>
            <span className="text-[11px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-[0.3em]">
              ₹200 FOR TWO
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
