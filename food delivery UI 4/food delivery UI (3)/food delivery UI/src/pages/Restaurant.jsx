import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import FoodItem from "../components/FoodItem";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Clock, Search, Heart, Share2, Tag } from "lucide-react";
import api from "../services/api";

export default function RestaurantPage({ search = "", setSearch }) {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [imageLoaded, setImageLoaded] = useState(false);

  const loadRestaurant = useCallback(async () => {
    try {
      const restaurantRes = await api.get(`/restaurants/${id}`);
      const restaurantData = restaurantRes.data;
      setRestaurant(restaurantData);
      const menuItems = restaurantData.menu || [];
      setMenu(
        menuItems.map((food) => ({
          ...food,
          imageUrl: food.imageUrl,
          available: true,
          isVeg: false,
          isBestSeller: false,
        }))
      );
    } catch (error) {
      console.log("Error loading restaurant", error);
      setRestaurant(null);
      setMenu([]);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadRestaurant();
  }, [loadRestaurant]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="h-64 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 dark:from-slate-700 dark:via-slate-600 dark:to-slate-700 rounded-3xl mb-8 animate-[shimmer_2s_infinite]"
        />
        <div className="h-10 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 dark:from-slate-700 dark:via-slate-600 dark:to-slate-700 rounded w-1/2 mb-4 animate-[shimmer_2s_infinite]" />
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="h-32 bg-gradient-to-r from-slate-100 via-slate-200 to-slate-100 dark:from-slate-800 dark:via-slate-700 dark:to-slate-800 rounded-2xl animate-[shimmer_2s_infinite]"
            />
          ))}
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-800">
          Restaurant not found.
        </h2>
      </div>
    );
  }

  const categories = [
    "All",
    ...new Set(menu.map((item) => item.category || "Main Course")),
  ];

  const filteredMenu = menu.filter((item) => {
    const matchesSearch = (item.name || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === "All" ||
      (item.category || "Main Course") === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 mt-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", damping: 20, duration: 0.6 }}
        className="bg-white dark:bg-dark-card rounded-[50px] overflow-hidden shadow-xl border border-gray-100 dark:border-slate-800 mb-16"
      >
        <div className="relative h-80 md:h-[450px] overflow-hidden">
          {/* Image placeholder */}
          <div className={`absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 ${imageLoaded ? 'opacity-0' : 'opacity-100'} transition-opacity duration-500`} />
          
          <motion.img
            initial={{ scale: 1.1, filter: "blur(8px)" }}
            animate={{
              scale: imageLoaded ? 1 : 1.1,
              filter: imageLoaded ? "blur(0px)" : "blur(8px)",
            }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            src={
              restaurant.image ||
              restaurant.imageUrl ||
              "https://via.placeholder.com/800"
            }
            alt={restaurant.name || "Restaurant"}
            className="w-full h-full object-cover"
            onLoad={() => setImageLoaded(true)}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />

          <div className="absolute top-8 right-8 flex gap-4">
            <motion.button
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-xl text-white flex items-center justify-center"
            >
              <Heart size={24} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-xl text-white flex items-center justify-center"
            >
              <Share2 size={24} />
            </motion.button>
          </div>

          <div className="absolute bottom-12 left-12 right-12 text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-5 mb-6"
            >
              <div className="bg-brand-green px-5 py-2 rounded-xl flex items-center gap-2 shadow-lg">
                <Star size={18} className="fill-white" />
                <span className="font-black">{restaurant.rating || 4.5}</span>
              </div>

              <div className="flex items-center gap-2 font-bold bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl">
                <Clock size={18} />
                {restaurant.deliveryTime || "30 mins"}
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-6xl md:text-8xl font-black mb-5"
            >
              {restaurant.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex gap-8 text-xs uppercase font-bold"
            >
              <span>{restaurant.cuisine || "Multi Cuisine"}</span>
              <span>{restaurant.address || "Location"}</span>
            </motion.div>
          </div>
        </div>

        <div className="px-10 py-8 bg-orange-50">
          <div className="flex items-center gap-5">
            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              className="w-16 h-16 bg-brand-orange rounded-xl flex items-center justify-center text-white shadow-lg"
            >
              <Tag size={28} />
            </motion.div>
            <div>
              <p className="font-black text-brand-orange text-lg">
                Special Offer
              </p>
              <p className="text-sm text-gray-600">
                60% OFF up to ₹120
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="sticky top-20 bg-white/80 dark:bg-dark-bg/80 backdrop-blur-xl py-6 mb-10 z-10 border-b border-gray-100 dark:border-slate-800">
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat, idx) => (
            <motion.button
              key={String(cat)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-4 rounded-2xl font-black transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-brand-orange to-orange-600 text-white shadow-lg shadow-brand-orange/30"
                  : "bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between gap-8 mb-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-4xl font-black text-gray-900 dark:text-white">
            {activeCategory === "All" ? "Signature Menu" : activeCategory}
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Explore {filteredMenu.length} dishes
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative w-full md:w-80"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search food..."
            className="w-full pl-12 pr-5 py-4 rounded-2xl bg-gray-100 dark:bg-slate-800 border-2 border-transparent focus:border-brand-orange focus:bg-white dark:focus:bg-dark-bg transition-all outline-none"
          />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {filteredMenu.length > 0 ? (
          filteredMenu.map((item, idx) => (
            <FoodItem
              key={String(item.id)}
              item={item}
              restaurant={restaurant}
              index={idx}
            />
          ))
        ) : (
          <div className="text-center py-20">
            <h2 className="text-3xl font-black text-gray-900 dark:text-white">
              No food found
            </h2>
          </div>
        )}
      </div>
    </div>
  );
}
