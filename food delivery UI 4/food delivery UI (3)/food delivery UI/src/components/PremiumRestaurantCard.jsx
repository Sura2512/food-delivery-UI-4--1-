import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Star, Ticket, MapPin, Bike, Clock } from 'lucide-react';

export default function PremiumRestaurantCard({ restaurant, index }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const {
    name = 'Premium Restaurant',
    cuisine = 'Multi Cuisine • Fast Food',
    location = 'Downtown',
    priceForTwo = '₹400',
    distance = '2.3 km',
    rating = 4.5,
    image = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80'
  } = restaurant;

  // Handle location object vs string
  const locationDisplay = typeof location === 'object' && location?.lat && location?.lng 
    ? 'Downtown' 
    : location;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: 'easeOut'
      }}
      whileHover={{ y: -8 }}
      className="group bg-white rounded-[20px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      <Link to={`/restaurant/${restaurant.id}`}>
        <div className="relative aspect-[16/9] overflow-hidden rounded-t-[20px]">
          <div className={`absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-300 ${imageLoaded ? 'opacity-0' : 'opacity-100'} transition-opacity duration-500`} />

          <motion.img
            initial={{ scale: 1.08, filter: 'blur(8px)' }}
            animate={{
              scale: imageLoaded ? 1 : 1.08,
              filter: imageLoaded ? 'blur(0px)' : 'blur(8px)'
            }}
            whileHover={{ scale: 1.12 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            src={image}
            alt={name}
            className="w-full h-full object-cover"
            onLoad={() => setImageLoaded(true)}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          <button
            onClick={(e) => {
              e.preventDefault();
              setIsFavorite(!isFavorite);
            }}
            className="absolute top-4 right-4 z-10"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: isFavorite ? 10 : -10 }}
              whileTap={{ scale: 0.9 }}
              className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 ${
                isFavorite
                  ? 'bg-red-500 text-white shadow-lg'
                  : 'bg-white/80 text-slate-700 hover:bg-white'
              }`}
            >
              <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
            </motion.div>
          </button>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 + 0.3 }}
            animate={isFavorite ? { scale: [1, 1.15, 1] } : {}}
            className="absolute bottom-4 right-4 z-10 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg"
          >
            <Star size={14} className="text-amber-500 fill-amber-500" />
            <span className="font-bold text-slate-800 text-sm">{rating}</span>
          </motion.div>

          <div className="absolute bottom-4 left-4 right-16 z-10">
            <h3 className="text-white font-bold text-[20px] md:text-[24px] leading-tight line-clamp-1 drop-shadow-lg">
              {name}
            </h3>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-slate-600 text-sm md:text-base font-medium line-clamp-1">
              {cuisine}
            </p>
            <div className="flex items-center gap-1 text-slate-600 text-sm">
              <Bike size={14} />
              <span>{distance}</span>
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-1 text-slate-600 text-sm">
              <MapPin size={14} />
              <span className="line-clamp-1">{locationDisplay}</span>
            </div>
            <span className="text-slate-700 font-semibold text-sm">{priceForTwo} for two</span>
          </div>

          <div className="flex flex-col gap-2 mb-3">
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.4 }}
              className="bg-[#16A34A] text-white font-semibold px-3 py-2 rounded-full flex items-center gap-2 text-sm"
            >
              <Ticket size={14} />
              <span>🎟 Flat 20% OFF on pre-booking</span>
              <span className="text-xs opacity-90">+2 More Offers</span>
            </motion.div>

            <div className="bg-[#DCFCE7] text-[#16A34A] font-medium px-3 py-2 rounded-full text-xs">
              Up to 10% OFF with Bank Offers
            </div>

            <div className="text-[#6D28D9] font-semibold text-xs px-1">
              Get extra ₹50 OFF using PAYTM UPI
            </div>
          </div>

          <div className="flex items-center gap-2 text-slate-500 text-xs border-t border-slate-100 pt-3">
            <Clock size={12} />
            <span>20-25 min</span>
            <span className="mx-1">•</span>
            <span className="text-[#16A34A]">Free Delivery</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
