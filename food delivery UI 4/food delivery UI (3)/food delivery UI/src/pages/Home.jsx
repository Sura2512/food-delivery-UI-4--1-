import { useEffect, useState, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  UtensilsCrossed,
  Store,
  Tag
} from 'lucide-react';
import PremiumRestaurantCard from '../components/PremiumRestaurantCard';
import PremiumSkeletonCard from '../components/PremiumSkeletonCard';
import api from '../services/api';

const categories = [
  { id: 'all', name: 'All', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300' },
  { id: 'veg', name: 'Veg', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300' },
  { id: 'non-veg', name: 'Non-Veg', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300' },
  { id: 'biryani', name: 'Biryani', image: 'https://images.unsplash.com/photo-1630409340015-7e4fa9a316d9?w=300' },
  { id: 'pizza', name: 'Pizza', image: 'https://images.unsplash.com/photo-1548365328-9f547fb1fd9c?w=300' },
  { id: 'burger', name: 'Burger', image: 'https://images.unsplash.com/photo-1550317138-10000687a72b?w=300' },
  { id: 'chinese', name: 'Chinese', image: 'https://images.unsplash.com/photo-1543352634-2533062b5006?w=300' },
  { id: 'south-indian', name: 'South Indian', image: 'https://images.unsplash.com/photo-1625947639511-067c5354c3a5?w=300' },
];

export default function Home({ search = '' }) {
  const [restaurants, setRestaurants] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await api.get('/restaurants');
      const data = Array.isArray(res.data) ? res.data : [];
      setRestaurants(data);
    } catch (err) {
      console.error('Failed to load restaurants:', err);
      setRestaurants([]);
    } finally {
      setLoading(false);
    }
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeftArrow(scrollLeft > 10);
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
  };

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const scrollAmount = 300;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  const filteredRestaurants = useMemo(() => {
    let filtered = [...restaurants];

    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(r =>
        (r.name || '').toLowerCase().includes(searchLower)
      );
    }

    if (selectedCategory !== 'all') {
      const cat = selectedCategory.toLowerCase();
      filtered = filtered.filter(r => {
        const menu = r.menu || [];
        const hasMatchingItem = menu.some(item => {
          const itemName = (item.name || '').toLowerCase();
          if (cat === 'veg') {
            return !itemName.includes('chicken') && !itemName.includes('mutton') && !itemName.includes('fish') && !itemName.includes('egg') && !itemName.includes('pork') && !itemName.includes('beef');
          }
          if (cat === 'non-veg') {
            return itemName.includes('chicken') || itemName.includes('mutton') || itemName.includes('fish') || itemName.includes('egg') || itemName.includes('pork') || itemName.includes('beef');
          }
          return itemName.includes(cat.replace('-', ' '));
        });
        const restaurantName = (r.name || '').toLowerCase();
        const cuisine = (r.cuisine || '').toLowerCase();
        return hasMatchingItem || restaurantName.includes(cat.replace('-', ' ')) || cuisine.includes(cat.replace('-', ' '));
      });
    }

    return filtered;
  }, [restaurants, search, selectedCategory]);

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-dark-bg overflow-x-hidden">
      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative bg-gradient-to-br from-brand-orange via-brand-orange/95 to-orange-600 pt-32 pb-24 px-4 md:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-black text-white mb-4 leading-tight"
            >
              It's
              <span className="text-yellow-300 mx-3">Food</span>
              Time!
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-orange-100 font-semibold"
            >
              Order delicious food and get it delivered in minutes!
            </motion.p>
          </div>

          {/* Search Bar */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-3xl mx-auto"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-white/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
              <div className="relative flex items-center gap-4 bg-white dark:bg-dark-card rounded-3xl p-4 shadow-2xl">
                <div className="p-4 bg-gradient-to-br from-brand-orange to-orange-600 rounded-2xl">
                  <Search className="text-white" size={28} />
                </div>
                <input
                  type="text"
                  placeholder="Search for restaurants, cuisines, dishes..."
                  className="flex-1 bg-transparent border-none outline-none text-lg font-semibold text-slate-800 dark:text-white placeholder:text-slate-400"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-br from-brand-orange to-orange-600 text-white font-black rounded-2xl shadow-lg shadow-orange-500/40"
                >
                  Search
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="max-w-7xl mx-auto px-4 md:px-8 -mt-12 relative z-10"
      >
        <div className="relative">
          <AnimatedScrollButton
            show={showLeftArrow}
            direction="left"
            onClick={() => scroll('left')}
          />

          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide"
            style={{ scrollBehavior: 'smooth' }}
          >
            {categories.map((cat, idx) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  initial={{ opacity: 0, scale: 0.8, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + idx * 0.05 }}
                  onClick={() => setSelectedCategory(cat.id)}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex flex-col items-center gap-4 min-w-[140px] md:min-w-[160px] cursor-pointer"
                >
                  <div
                    className={`relative w-28 h-28 md:w-32 md:h-32 rounded-[40px] flex items-center justify-center transition-all duration-300 overflow-hidden shadow-lg ${
                      isSelected
                        ? 'bg-gradient-to-br from-brand-orange to-orange-600 shadow-[0_10px_40px_rgba(252,128,25,0.4)] scale-110'
                        : 'bg-white dark:bg-dark-card hover:shadow-xl'
                    }`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover"
                    />
                    {isSelected && (
                      <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/20 to-orange-600/20" />
                    )}
                  </div>
                  <span
                    className={`text-base font-black transition-all duration-300 ${
                      isSelected ? 'text-brand-orange' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {cat.name}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <AnimatedScrollButton
            show={showRightArrow}
            direction="right"
            onClick={() => scroll('right')}
          />
        </div>
      </motion.div>

      {/* Restaurants Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-2">
              Top <span className="text-brand-orange">Restaurants</span>
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 font-semibold">
              Near you, ready to order
            </p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, idx) => (
              <PremiumSkeletonCard key={idx} index={idx} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRestaurants.map((restaurant, idx) => (
              <PremiumRestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                index={idx}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function AnimatedScrollButton({ show, direction, onClick }) {
  return (
    <motion.button
      initial={{ opacity: 0, x: direction === 'left' ? -20 : 20 }}
      animate={{ 
        opacity: show ? 1 : 0, 
        x: show ? 0 : direction === 'left' ? -20 : 20,
        pointerEvents: show ? 'auto' : 'none'
      }}
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="absolute top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-700 rounded-full shadow-xl flex items-center justify-center"
      style={{ [direction]: direction === 'left' ? -10 : -10 }}
    >
      {direction === 'left' ? (
        <ChevronLeft size={28} className="text-brand-orange" />
      ) : (
        <ChevronRight size={28} className="text-brand-orange" />
      )}
    </motion.button>
  );
}
