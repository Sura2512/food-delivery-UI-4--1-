import { motion } from 'framer-motion';

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto px-4"
      >
        <h1 className="text-4xl md:text-5xl font-black mb-8 bg-gradient-to-r from-brand-orange to-brand-orange-light bg-clip-text text-transparent">
          Cookie Policy
        </h1>

        <div className="space-y-8">
          <section className="bg-light-card dark:bg-dark-card p-8 rounded-3xl border border-slate-200 dark:border-dark-border">
            <h2 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">What Are Cookies?</h2>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              Cookies are small text files that are stored on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our site.
            </p>
          </section>

          <section className="bg-light-card dark:bg-dark-card p-8 rounded-3xl border border-slate-200 dark:border-dark-border">
            <h2 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Types of Cookies We Use</h2>
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-2">Performance Cookies</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  These cookies help us improve website performance by collecting anonymous information about how you interact with our site.
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-2">User Preferences</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  These cookies remember your preferences, like your language and region settings, to make your next visit smoother.
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-2">Analytics Cookies</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  Analytics cookies help us understand how users interact with our website, which allows us to improve our services and user experience.
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-2">Necessary Cookies</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  These cookies are essential for the basic functioning of our website and cannot be disabled in our systems.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-light-card dark:bg-dark-card p-8 rounded-3xl border border-slate-200 dark:border-dark-border">
            <h2 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Managing Your Cookies</h2>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              You can manage or disable cookies through your browser settings. Please note that disabling some cookies may affect your experience on our website.
            </p>
          </section>

          <section className="bg-light-card dark:bg-dark-card p-8 rounded-3xl border border-slate-200 dark:border-dark-border">
            <h2 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Updates to This Policy</h2>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              We may update our Cookie Policy from time to time. Any changes will be posted on this page, and we encourage you to review it periodically.
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
