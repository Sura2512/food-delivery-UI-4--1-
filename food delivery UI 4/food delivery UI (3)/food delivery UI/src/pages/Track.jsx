import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, Package, CheckCircle, XCircle, Phone, ArrowRight, MapPin, Clock } from 'lucide-react';

export default function Track() {
  const [order, setOrder] = useState(() => {
    try {
      const raw = localStorage.getItem('fd_last_order');
      return raw ? JSON.parse(raw) : { id: 'BK-7721', status: 'Preparing' }; // Mock if none exists
    } catch {
      return { id: 'BK-7721', status: 'Preparing' };
    }
  });
  const [reason, setReason] = useState('');

  const update = (updates) => {
    const next = { ...(order || {}), ...updates };
    setOrder(next);
    try {
      localStorage.setItem('fd_last_order', JSON.stringify(next));
    } catch {
      void 0;
    }
  };

  if (!order) return (
    <div className="max-w-4xl mx-auto px-4 py-32 text-center mt-20">
      <div className="bg-white dark:bg-dark-card p-20 rounded-[50px] shadow-2xl border border-gray-100 dark:border-slate-800/50">
        <div className="w-32 h-32 bg-gray-100 dark:bg-slate-800 rounded-[40px] flex items-center justify-center mx-auto mb-8">
            <Truck size={48} className="text-gray-300" />
        </div>
        <h2 className="text-3xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">No active orders</h2>
        <p className="text-gray-500 dark:text-slate-500 font-bold uppercase text-[10px] tracking-[0.3em] mt-4">Place an order to see live tracking here</p>
      </div>
    </div>
  );

  const steps = ['Preparing', 'Picked up', 'On the way', 'Delivered'];
  const currentIdx = steps.indexOf(order.status);

  const advance = () => {
    const idx = steps.indexOf(order.status);
    update({ status: steps[Math.min(idx + 1, steps.length - 1)] });
  };
  const cancel = () => {
    if (!reason) {
      alert('Please select a reason to cancel');
      return;
    }
    update({ status: 'Cancelled', cancelReason: reason });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-20 mt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16">
        <div>
          <div className="flex items-center gap-5 mb-4">
            <div className="w-14 h-14 bg-brand-orange rounded-[20px] flex items-center justify-center text-white shadow-[0_15px_30px_rgba(252,128,25,0.2)]">
                <Truck size={32} />
            </div>
            <h1 className="text-5xl font-black text-gray-900 dark:text-white tracking-tighter uppercase leading-none">Live Tracking</h1>
          </div>
          <p className="text-gray-500 dark:text-slate-500 font-black uppercase text-[10px] tracking-[0.4em] ml-1">
            Order ID: <span className="text-brand-orange">#{order.id}</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Status Tracker */}
        <div className="lg:col-span-7">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-dark-card p-10 md:p-16 rounded-[50px] shadow-2xl border border-gray-100 dark:border-slate-800/50 relative overflow-hidden"
          >
            {order.status === 'Cancelled' ? (
              <div className="text-center py-10">
                <div className="w-24 h-24 bg-red-500/10 rounded-[32px] flex items-center justify-center mx-auto mb-8 text-red-500">
                    <XCircle size={48} />
                </div>
                <h3 className="text-3xl font-black text-red-500 uppercase tracking-tighter mb-4">Order Cancelled</h3>
                <p className="text-gray-500 dark:text-slate-400 font-bold italic">Reason: {order.cancelReason}</p>
              </div>
            ) : (
              <div className="space-y-12">
                {steps.map((step, i) => (
                  <div key={step} className="flex gap-8 relative">
                    {i !== steps.length - 1 && (
                      <div className={`absolute left-7 top-14 w-1 h-12 rounded-full transition-colors duration-1000 ${
                        i < currentIdx ? 'bg-brand-green' : 'bg-gray-100 dark:bg-slate-800'
                      }`} />
                    )}
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-1000 z-10 ${
                      i <= currentIdx 
                        ? 'bg-brand-green text-white shadow-xl shadow-brand-green/20' 
                        : 'bg-gray-50 dark:bg-slate-800 text-gray-300'
                    }`}>
                      {i < currentIdx ? <CheckCircle size={28} /> : i === currentIdx ? <Clock size={28} className="animate-spin-slow" /> : <Package size={28} />}
                    </div>
                    <div className="flex-1 pt-2">
                      <h4 className={`text-xl font-black uppercase tracking-tight transition-colors duration-1000 ${
                        i <= currentIdx ? 'text-gray-900 dark:text-white' : 'text-gray-300 dark:text-slate-700'
                      }`}>{step}</h4>
                      <p className={`text-xs font-bold uppercase tracking-widest mt-1 transition-colors duration-1000 ${
                        i <= currentIdx ? 'text-brand-green' : 'text-gray-300 dark:text-slate-700'
                      }`}>
                        {i < currentIdx ? 'Completed' : i === currentIdx ? 'In Progress' : 'Pending'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* Actions & Courier */}
        <div className="lg:col-span-5 space-y-10">
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-dark-card p-10 rounded-[50px] shadow-2xl border border-gray-100 dark:border-slate-800/50"
          >
            <div className="flex items-center gap-6 mb-10">
                <div className="w-16 h-16 bg-brand-orange/10 rounded-[24px] overflow-hidden border-2 border-brand-orange/20">
                    <img src="https://i.pravatar.cc/150?u=delivery" alt="Courier" className="w-full h-full object-cover" />
                </div>
                <div>
                    <h3 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Rajesh Kumar</h3>
                    <p className="text-[10px] font-black text-brand-orange uppercase tracking-[0.2em]">Your Delivery Hero</p>
                </div>
            </div>

            <div className="space-y-6 mb-10">
                <div className="flex items-center gap-5 p-5 bg-gray-50 dark:bg-slate-800/50 rounded-3xl border border-gray-100 dark:border-slate-700/50">
                    <div className="w-10 h-10 bg-white dark:bg-slate-700 rounded-xl flex items-center justify-center text-brand-orange shadow-sm">
                        <MapPin size={20} />
                    </div>
                    <div>
                        <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Current Location</p>
                        <p className="text-xs font-bold text-gray-700 dark:text-gray-200">Near Powai Lake, Mumbai</p>
                    </div>
                </div>
                <div className="flex items-center gap-5 p-5 bg-gray-50 dark:bg-slate-800/50 rounded-3xl border border-gray-100 dark:border-slate-700/50">
                    <div className="w-10 h-10 bg-white dark:bg-slate-700 rounded-xl flex items-center justify-center text-brand-green shadow-sm">
                        <Clock size={20} />
                    </div>
                    <div>
                        <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Estimated Arrival</p>
                        <p className="text-xs font-bold text-gray-700 dark:text-gray-200">12 - 15 Minutes</p>
                    </div>
                </div>
            </div>

            <button 
              onClick={() => window.location.href = 'tel:+911234567890'}
              className="w-full py-5 bg-brand-orange text-white font-black rounded-2xl hover:bg-brand-orange/90 transition-all shadow-xl shadow-brand-orange/20 flex items-center justify-center gap-4 uppercase tracking-[0.2em] text-xs group"
            >
              <Phone size={18} className="group-hover:rotate-12 transition-transform" />
              Call Courier
            </button>
          </motion.div>

          {/* Admin Simulation Controls (for demo) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gray-50 dark:bg-dark-card/50 p-10 rounded-[50px] border-2 border-dashed border-gray-200 dark:border-slate-800"
          >
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mb-8 text-center">Simulation Controls</h4>
            
            <div className="space-y-6">
                <button 
                  onClick={advance} 
                  disabled={order.status === 'Delivered' || order.status === 'Cancelled'}
                  className="w-full py-4 bg-white dark:bg-slate-800 text-gray-900 dark:text-white font-black rounded-2xl border-2 border-gray-100 dark:border-slate-700 hover:border-brand-green hover:text-brand-green transition-all flex items-center justify-center gap-4 uppercase tracking-widest text-[10px] disabled:opacity-30"
                >
                  Advance Status <ArrowRight size={16} />
                </button>

                <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-slate-800">
                    <select 
                      value={reason} 
                      onChange={(e) => setReason(e.target.value)}
                      className="w-full px-6 py-4 bg-white dark:bg-slate-800 border-2 border-gray-100 dark:border-slate-700 rounded-2xl text-[10px] font-black uppercase tracking-widest outline-none focus:border-red-500 transition-all"
                    >
                      <option value="">Select reason to cancel</option>
                      <option value="Change of mind">Change of mind</option>
                      <option value="Ordered by mistake">Ordered by mistake</option>
                      <option value="Delay expected">Delay expected</option>
                      <option value="Other">Other</option>
                    </select>
                    <button 
                      onClick={cancel} 
                      disabled={order.status === 'Delivered' || order.status === 'Cancelled'}
                      className="w-full py-4 bg-red-50 text-red-500 font-black rounded-2xl border-2 border-red-100 hover:bg-red-500 hover:text-white transition-all flex items-center justify-center gap-4 uppercase tracking-widest text-[10px] disabled:opacity-30"
                    >
                      Cancel Order <XCircle size={16} />
                    </button>
                </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
