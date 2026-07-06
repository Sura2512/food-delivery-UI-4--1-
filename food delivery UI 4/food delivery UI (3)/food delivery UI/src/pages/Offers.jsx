import { motion } from 'framer-motion';
import { Tag, Zap, Gift, Percent } from 'lucide-react';

export default function Offers() {
  const offers = [
    {
      id: 1,
      title: 'Welcome Offer',
      description: 'Get 60% OFF up to ₹120 on your first order.',
      code: 'WELCOME60',
      icon: <Zap size={24} />,
      color: 'bg-orange-500',
    },
    {
      id: 2,
      title: 'Free Delivery',
      description: 'Enjoy zero delivery fee on orders above ₹199.',
      code: 'FREEDEL',
      icon: <Gift size={24} />,
      color: 'bg-green-500',
    },
    {
      id: 3,
      title: 'Weekend Special',
      description: 'Flat ₹100 OFF on all orders this Saturday & Sunday.',
      code: 'WEEKEND100',
      icon: <Percent size={24} />,
      color: 'bg-blue-500',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-20 mt-20">
      <div className="text-center mb-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-20 h-20 bg-brand-orange/10 rounded-[30px] flex items-center justify-center mx-auto mb-8 text-brand-orange"
        >
          <Tag size={40} />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter uppercase mb-6"
        >
          Exclusive Offers
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 dark:text-slate-500 font-black uppercase text-[10px] tracking-[0.4em]"
        >
          Premium deals curated just for you
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {offers.map((offer, i) => (
          <motion.div
            key={offer.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -10 }}
            className="bg-white dark:bg-dark-card rounded-[40px] p-10 border border-gray-100 dark:border-slate-800/50 shadow-[0_20px_50px_rgba(0,0,0,0.03)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.2)] group"
          >
            <div className={`w-16 h-16 ${offer.color} rounded-[20px] flex items-center justify-center text-white mb-8 shadow-lg group-hover:rotate-12 transition-transform duration-500`}>
              {offer.icon}
            </div>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-4 tracking-tight uppercase">{offer.title}</h3>
            <p className="text-gray-500 dark:text-slate-400 font-bold mb-10 leading-relaxed text-sm italic">
              {offer.description}
            </p>
            <div className="flex items-center justify-between gap-4 p-4 bg-gray-50 dark:bg-slate-800/50 rounded-2xl border-2 border-dashed border-gray-200 dark:border-slate-700">
              <span className="text-xs font-black text-gray-800 dark:text-white tracking-widest uppercase">{offer.code}</span>
              <button className="text-[10px] font-black text-brand-orange uppercase tracking-widest hover:text-brand-orange/80 transition-colors">
                Copy Code
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-24 p-12 bg-brand-orange rounded-[50px] relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:scale-110 transition-transform duration-[2000ms]" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="text-white">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4">Refer a friend</h2>
            <p className="text-white/80 font-bold text-sm max-w-md italic tracking-tight">
              Share the joy of premium food with your friends and get ₹200 off on your next 3 orders!
            </p>
          </div>
          <button className="px-12 py-5 bg-white text-brand-orange font-black rounded-[24px] hover:bg-gray-100 transition-all shadow-2xl shadow-black/20 uppercase tracking-widest text-xs">
            Invite Now
          </button>
        </div>
      </div>
    </div>
  );
}
