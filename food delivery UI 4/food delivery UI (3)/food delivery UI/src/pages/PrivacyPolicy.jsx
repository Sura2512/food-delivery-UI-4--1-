import { motion } from 'framer-motion';

export default function PrivacyPolicy() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto px-4 py-12"
    >
      <h1 className="text-4xl font-black mb-8 bg-gradient-to-r from-brand-orange to-brand-green bg-clip-text text-transparent">
        Privacy Policy
      </h1>

      <div className="space-y-6 text-slate-700 dark:text-slate-300">
        <section className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-slate-100 dark:border-slate-800">
          <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100">Information Collection</h2>
          <p>User information is collected only for order processing.</p>
        </section>

        <section className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-slate-100 dark:border-slate-800">
          <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100">Payment Security</h2>
          <p>Payment information is encrypted and secure.</p>
        </section>

        <section className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-slate-100 dark:border-slate-800">
          <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100">Data Sharing</h2>
          <p>We do not sell personal data.</p>
        </section>

        <section className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-slate-100 dark:border-slate-800">
          <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100">Account Deletion</h2>
          <p>Users may request account deletion.</p>
        </section>

        <section className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-slate-100 dark:border-slate-800">
          <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100">Data Usage</h2>
          <p>Data is used to improve service quality.</p>
        </section>
      </div>
    </motion.div>
  );
}
