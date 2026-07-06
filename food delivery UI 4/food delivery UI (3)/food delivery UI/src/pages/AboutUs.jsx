import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import {
  Truck,
  ShieldCheck,
  MapPin,
  Headphones,
  UtensilsCrossed,
  Target,
  Eye,
  TrendingUp
} from 'lucide-react';

const AnimatedCounter = ({ from, to, duration = 2, suffix = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (isInView) {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        setCount(Math.floor(progress * (to - from) + from));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, from, to, duration]);

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5 }}
    >
      {count}
      {suffix}
    </motion.span>
  );
};

const sections = [
  {
    title: 'Our Mission',
    description: 'To make food delivery simple, fast, and accessible for everyone, while supporting local restaurants and communities.',
    icon: <Target className="text-brand-orange" />,
  },
  {
    title: 'Our Vision',
    description: 'To become the most trusted food delivery platform, known for quality, reliability, and outstanding customer experience.',
    icon: <Eye className="text-brand-green" />,
  },
];

const services = [
  {
    title: 'Fast Delivery',
    description: 'We ensure your food reaches you hot and fresh with our optimized delivery network.',
    icon: <Truck size={28} />,
    color: 'from-brand-orange to-brand-orange-light',
  },
  {
    title: 'Secure Payments',
    description: 'Your payment information is encrypted and protected with the highest security standards.',
    icon: <ShieldCheck size={28} />,
    color: 'from-brand-green to-emerald-500',
  },
  {
    title: 'Live Order Tracking',
    description: 'Track your order in real-time from the restaurant to your doorstep.',
    icon: <MapPin size={28} />,
    color: 'from-blue-500 to-indigo-500',
  },
  {
    title: 'Customer Support',
    description: 'Our dedicated support team is always ready to help you with any queries or issues.',
    icon: <Headphones size={28} />,
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Restaurant Partnerships',
    description: 'We partner with the best local restaurants to bring you a wide variety of delicious cuisines.',
    icon: <UtensilsCrossed size={28} />,
    color: 'from-orange-500 to-yellow-500',
  },
  {
    title: 'Trending Offers',
    description: 'Get amazing discounts and offers on your favorite restaurants and dishes.',
    icon: <TrendingUp size={28} />,
    color: 'from-red-500 to-rose-500',
  },
];

const stats = [
  { label: 'Orders Delivered', value: 10000, suffix: '+' },
  { label: 'Partner Restaurants', value: 500, suffix: '+' },
  { label: 'Happy Customers', value: 50000, suffix: '+' },
];

export default function AboutUs() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-brand-orange to-brand-green bg-clip-text text-transparent">
            About BlinkBite
          </h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            BlinkBite is a modern food delivery platform designed to connect customers with their favorite restaurants quickly and efficiently. Our platform offers fast delivery, secure online payments, live order tracking, and a seamless food ordering experience while supporting local restaurant partners.
          </p>
        </motion.div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white dark:bg-dark-card p-10 rounded-3xl border border-slate-100 dark:border-slate-800 text-center shadow-premium"
            >
              <div className="text-5xl md:text-6xl font-black bg-gradient-to-r from-brand-orange to-brand-orange-light bg-clip-text text-transparent mb-3">
                <AnimatedCounter from={0} to={stat.value} suffix={stat.suffix} duration={2} />
              </div>
              <p className="text-slate-600 dark:text-slate-400 font-semibold text-sm md:text-base uppercase tracking-wider">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white dark:bg-dark-card p-8 md:p-10 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-premium"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-brand-orange/10 to-brand-green/10 dark:from-brand-orange/20 dark:to-brand-green/20 rounded-2xl flex items-center justify-center mb-6">
                {section.icon}
              </div>
              <h3 className="text-2xl md:text-3xl font-black mb-4 text-slate-900 dark:text-white">
                {section.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {section.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Services */}
        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-black mb-12 text-center text-slate-900 dark:text-white"
          >
            Our Services
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -10 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-dark-card p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-premium hover:shadow-premium transition-all duration-300 group"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-black mb-3 text-slate-900 dark:text-white group-hover:text-brand-orange transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
