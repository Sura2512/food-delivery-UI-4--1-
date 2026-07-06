import { motion } from 'framer-motion';

export default function TermsConditions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto px-4 py-12"
    >
      <h1 className="text-4xl font-black mb-8 bg-gradient-to-r from-brand-orange to-brand-green bg-clip-text text-transparent">
        Terms & Conditions
      </h1>

      <div className="space-y-6 text-slate-700 dark:text-slate-300">
        <section className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-slate-100 dark:border-slate-800">
          <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100">Account Information</h2>
          <p>Users must provide accurate account details.</p>
        </section>

        <section className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-slate-100 dark:border-slate-800">
          <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100">Order Availability</h2>
          <p>Orders depend on restaurant availability.</p>
        </section>

        <section className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-slate-100 dark:border-slate-800">
          <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100">Refunds</h2>
          <p>Refunds follow cancellation policies.</p>
        </section>

        <section className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-slate-100 dark:border-slate-800">
          <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100">Platform Abuse</h2>
          <p>Abuse of platform may lead to account suspension.</p>
        </section>

        <section className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-slate-100 dark:border-slate-800">
          <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100">Price Changes</h2>
          <p>Prices and offers may change without notice.</p>
        </section>
      </div>
    </motion.div>
  );
}
