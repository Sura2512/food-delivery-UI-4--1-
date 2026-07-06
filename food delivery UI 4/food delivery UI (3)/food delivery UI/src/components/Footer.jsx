import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Briefcase
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Company',
      links: [
        { name: 'About Us', path: '/about' },
        { name: 'Contact Us', path: '/help' },
        { name: 'FAQ', path: '/help' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', path: '/privacy' },
        { name: 'Cookie Policy', path: '/cookies' },
        { name: 'Terms & Conditions', path: '/terms' },
      ],
    },
  ];

  const socialLinks = [
    { icon: <Facebook size={20} />, href: '#' },
    { icon: <Instagram size={20} />, href: '#' },
    { icon: <Twitter size={20} />, href: '#' },
    { icon: <Linkedin size={20} />, href: '#' },
  ];

  return (
    <footer className="bg-white dark:bg-dark-footer text-slate-600 dark:text-slate-400 pt-20 pb-10 relative overflow-hidden border-t border-slate-100 dark:border-slate-800">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-orange/20 to-transparent" />

      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand Section */}
          <div className="lg:col-span-5">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <motion.div
                whileHover={{ rotate: -10, scale: 1.05 }}
                className="w-12 h-12 bg-brand-orange rounded-2xl flex items-center justify-center text-white shadow-lg shadow-brand-orange/20"
              >
                <Briefcase size={24} fill="currentColor" />
              </motion.div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white">
                  BLINKBITE
                </span>
                <span className="text-[10px] font-black text-brand-orange tracking-[0.3em] uppercase opacity-80">
                  Fast As You Need
                </span>
              </div>
            </Link>
            <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-md leading-relaxed font-semibold text-sm">
              Revolutionizing food delivery with premium service, lightning-fast speed, and a curated selection of the finest local flavors.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ y: -6, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center transition-all hover:bg-brand-orange hover:text-white text-slate-600 dark:text-slate-400"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-10">
            {footerSections.map((section, idx) => (
              <div key={section.title}>
                <h4 className="text-slate-900 dark:text-white font-black mb-6 text-sm uppercase tracking-[0.3em] relative inline-block">
                  {section.title}
                  <div className="absolute -bottom-2 left-0 w-8 h-1 bg-brand-orange rounded-full" />
                </h4>
                <ul className="space-y-4">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.path}
                        className="text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-brand-orange transition-all duration-300 flex items-center gap-3 group"
                      >
                        <div className="w-1.5 h-1.5 bg-brand-orange rounded-full scale-0 group-hover:scale-100 transition-transform shadow-[0_0_10px_rgba(252,128,25,0.5)]" />
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent mb-10" />

        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-6 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 dark:text-slate-600">
            <p>© {currentYear} BLINKBITE. ALL RIGHTS RESERVED.</p>
            <div className="hidden md:block w-2 h-2 bg-slate-200 dark:bg-slate-700 rounded-full" />
            <p>CRAFTED WITH PASSION FOR FOODIES</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
