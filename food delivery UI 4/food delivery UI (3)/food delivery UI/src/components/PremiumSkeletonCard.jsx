import { motion } from 'framer-motion';

export default function PremiumSkeletonCard({ index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-[20px] overflow-hidden shadow-sm"
    >
      <div className="aspect-[16/9] bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 rounded-t-[20px] animate-[shimmer_2s_infinite]" />

      <div className="p-5 space-y-4">
        <div className="h-6 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 rounded-full w-3/4 animate-[shimmer_2s_infinite]" />
        
        <div className="flex justify-between">
          <div className="h-4 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 rounded-full w-2/3 animate-[shimmer_2s_infinite]" />
          <div className="h-4 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 rounded-full w-20 animate-[shimmer_2s_infinite]" />
        </div>
        
        <div className="flex justify-between">
          <div className="h-4 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 rounded-full w-1/2 animate-[shimmer_2s_infinite]" />
          <div className="h-4 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 rounded-full w-24 animate-[shimmer_2s_infinite]" />
        </div>
        
        <div className="space-y-2">
          <div className="h-8 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 rounded-full animate-[shimmer_2s_infinite]" />
          <div className="h-6 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 rounded-full animate-[shimmer_2s_infinite]" />
        </div>
        
        <div className="h-4 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 rounded-full w-1/2 pt-3 border-t border-slate-100 animate-[shimmer_2s_infinite]" />
      </div>
    </motion.div>
  );
}
