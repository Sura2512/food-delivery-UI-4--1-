import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  Truck, 
  RotateCcw, 
  Phone, 
  HelpCircle, 
  XCircle, 
  ShieldAlert, 
  ChevronDown, 
  Send, 
  User, 
  Bot,
  Search
} from 'lucide-react';

export default function Help() {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! How can I help you today?' },
  ]);
  const [input, setInput] = useState('');
  const [activeFaq, setActiveFaq] = useState(null);
  const navigate = useNavigate();
  const chatRef = useRef(null);
  const refundRef = useRef(null);
  const faqRef = useRef(null);

  const send = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = { from: 'you', text: input.trim() };
    const reply = {
      from: 'bot',
      text:
        input.toLowerCase().includes('refund') || input.toLowerCase().includes('damage')
          ? 'You can submit a refund/damage claim below. Our team typically reviews these within 24 hours.'
          : input.toLowerCase().includes('track')
          ? 'You can track your live order status on the tracking page in your account.'
          : 'I appreciate the information. Let me connect you with a specialist who can help further.',
    };
    setMessages((m) => [...m, userMsg, reply]);
    setInput('');
  };

  const sos = () => {
    alert('Safety requested. Our emergency response team has been notified of your location.');
  };

  const supportFeatures = [
    { name: 'Live Chat', icon: <MessageSquare size={24} />, priority: 'Critical', color: 'text-brand-orange bg-brand-orange/10', action: () => chatRef.current?.scrollIntoView({ behavior: 'smooth' }) },
    { name: 'Order Tracking', icon: <Truck size={24} />, priority: 'High', color: 'text-blue-500 bg-blue-500/10', action: () => navigate('/track') },
    { name: 'Refunds', icon: <RotateCcw size={24} />, priority: 'Critical', color: 'text-red-500 bg-red-500/10', action: () => refundRef.current?.scrollIntoView({ behavior: 'smooth' }) },
    { name: 'Call Support', icon: <Phone size={24} />, priority: 'High', color: 'text-green-500 bg-green-500/10', action: () => window.location.href = 'tel:+911234567890' },
    { name: 'FAQ', icon: <HelpCircle size={24} />, priority: 'High', color: 'text-purple-500 bg-purple-500/10', action: () => faqRef.current?.scrollIntoView({ behavior: 'smooth' }) },
    { name: 'Cancellation', icon: <XCircle size={24} />, priority: 'High', color: 'text-slate-500 bg-slate-500/10', action: () => navigate('/track') },
    { name: 'Safety SOS', icon: <ShieldAlert size={24} />, priority: 'Critical', color: 'text-rose-600 bg-rose-600/10', action: () => sos() },
  ];

  const faqs = [
    { q: 'How do I cancel my order?', a: 'Go to your live tracking page and select the "Cancel Order" option. Please note that cancellations are only possible before the restaurant starts preparing your food.' },
    { q: 'How do I request a refund?', a: 'If your order was damaged or items were missing, use the Refund Request form at the bottom of this page. Upload a photo of the received items for faster processing.' },
    { q: 'How long does delivery take?', a: 'Delivery typically takes 25-45 minutes depending on the distance from the restaurant and current traffic conditions.' },
    { q: 'Can I change my delivery address?', a: 'Addresses can only be changed within the first 2 minutes of placing an order. Contact support immediately via live chat for assistance.' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-20 mt-20">
      {/* Header Section */}
      <div className="text-center mb-24">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter uppercase mb-6"
        >
          Help & Support
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 dark:text-slate-500 font-black uppercase text-[10px] tracking-[0.4em]"
        >
          We're here to ensure your experience is flawless
        </motion.p>
      </div>

      {/* Support Features Grid */}
      <section className="mb-32">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
          {supportFeatures.map((feature, i) => (
            <motion.div
              key={feature.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -5, scale: 1.05 }}
              onClick={feature.action}
              className="flex flex-col items-center gap-4 cursor-pointer p-6 bg-white dark:bg-dark-card rounded-[32px] border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all group text-center"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${feature.color} group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-900 dark:text-white uppercase tracking-tight mb-1">{feature.name}</p>
                <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest ${
                  feature.priority === 'Critical' ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'
                }`}>
                  {feature.priority}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* FAQ Section */}
        <section ref={faqRef} className="space-y-10">
          <div>
            <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter uppercase mb-4">Common Questions</h3>
            <div className="h-1.5 w-20 bg-brand-orange rounded-full" />
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white dark:bg-dark-card rounded-3xl border border-gray-100 dark:border-slate-800 overflow-hidden">
                <button 
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="text-sm font-black text-gray-800 dark:text-gray-200 uppercase tracking-tight">{faq.q}</span>
                  <ChevronDown className={`text-gray-400 transition-transform duration-500 ${activeFaq === i ? 'rotate-180 text-brand-orange' : ''}`} size={20} />
                </button>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-6"
                    >
                      <p className="text-sm font-bold text-gray-500 dark:text-slate-500 italic leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        {/* Live Chat Section */}
        <section ref={chatRef} className="space-y-10">
          <div>
            <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter uppercase mb-4">Live Support</h3>
            <div className="h-1.5 w-20 bg-brand-orange rounded-full" />
          </div>

          <div className="bg-white dark:bg-dark-card rounded-[40px] border border-gray-100 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col h-[500px]">
            <div className="bg-brand-orange p-6 text-white flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <Bot size={24} />
                </div>
                <div>
                  <p className="text-sm font-black uppercase tracking-widest leading-none mb-1">Support Bot</p>
                  <span className="text-[10px] font-bold text-white/70 uppercase">Always Active</span>
                </div>
              </div>
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
              {messages.map((msg, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex ${msg.from === 'bot' ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`flex gap-3 max-w-[80%] ${msg.from === 'bot' ? 'flex-row' : 'flex-row-reverse'}`}>
                    <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${
                      msg.from === 'bot' ? 'bg-gray-100 text-gray-400' : 'bg-brand-orange text-white'
                    }`}>
                      {msg.from === 'bot' ? <Bot size={16} /> : <User size={16} />}
                    </div>
                    <div className={`p-4 rounded-2xl text-sm font-bold ${
                      msg.from === 'bot' 
                        ? 'bg-gray-50 dark:bg-slate-800 text-gray-700 dark:text-gray-300' 
                        : 'bg-brand-orange/10 text-brand-orange'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <form onSubmit={send} className="p-6 bg-gray-50 dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800">
              <div className="relative">
                <input 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything..."
                  className="w-full pl-6 pr-14 py-4 bg-white dark:bg-dark-card border-2 border-transparent focus:border-brand-orange rounded-2xl text-sm font-bold outline-none shadow-sm transition-all"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-brand-orange text-white rounded-xl hover:bg-brand-orange/90 transition-all shadow-lg shadow-brand-orange/20">
                  <Send size={18} />
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>

      {/* Refund Form Section */}
      <section ref={refundRef} className="mt-32 max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter uppercase mb-4">Refund Request</h3>
          <p className="text-gray-500 dark:text-slate-500 font-bold text-xs uppercase tracking-widest">Submit details for damaged or missing items</p>
        </div>

        <form 
          onSubmit={(e) => { e.preventDefault(); alert('Request submitted successfully'); }}
          className="bg-white dark:bg-dark-card p-10 md:p-12 rounded-[50px] border border-gray-100 dark:border-slate-800 shadow-2xl space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Order ID</label>
              <input placeholder="#BK-10923" className="w-full px-6 py-4 bg-gray-50 dark:bg-slate-800 border-2 border-transparent focus:border-brand-orange rounded-2xl text-sm font-bold outline-none transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Contact Detail</label>
              <input placeholder="Email or Mobile" className="w-full px-6 py-4 bg-gray-50 dark:bg-slate-800 border-2 border-transparent focus:border-brand-orange rounded-2xl text-sm font-bold outline-none transition-all" />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Issue Type</label>
            <select className="w-full px-6 py-4 bg-gray-50 dark:bg-slate-800 border-2 border-transparent focus:border-brand-orange rounded-2xl text-sm font-bold outline-none transition-all appearance-none cursor-pointer">
              <option value="">Select an issue</option>
              <option value="missing">Missing Items</option>
              <option value="damage">Damaged Packaging</option>
              <option value="quality">Food Quality Issue</option>
              <option value="wrong">Wrong Items Received</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Description</label>
            <textarea placeholder="Tell us what happened..." rows="4" className="w-full px-6 py-4 bg-gray-50 dark:bg-slate-800 border-2 border-transparent focus:border-brand-orange rounded-2xl text-sm font-bold outline-none transition-all resize-none" />
          </div>

          <button className="w-full py-5 bg-brand-orange text-white font-black rounded-2xl hover:bg-brand-orange/90 transition-all shadow-xl shadow-brand-orange/20 uppercase tracking-[0.2em] text-xs mt-4">
            Submit Claim
          </button>
        </form>
      </section>
    </div>
  );
}
