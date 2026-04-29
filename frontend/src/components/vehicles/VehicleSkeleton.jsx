import { motion } from 'framer-motion';

const VehicleSkeleton = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white overflow-hidden border border-zinc-200 flex flex-col h-full animate-pulse"
      style={{ borderRadius: '16px' }}
    >
      <div className="relative aspect-[4/3] bg-zinc-200" />
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <div className="h-6 bg-zinc-200 rounded w-2/3"></div>
          <div className="h-5 bg-zinc-200 rounded w-12"></div>
        </div>
        
        <div className="space-y-2 mb-6">
          <div className="h-4 bg-zinc-100 rounded w-full"></div>
          <div className="h-4 bg-zinc-100 rounded w-5/6"></div>
        </div>

        <div className="flex gap-4 mt-auto pt-4 border-t border-zinc-100">
          <div className="h-4 bg-zinc-200 rounded w-16"></div>
          <div className="h-4 bg-zinc-200 rounded w-16"></div>
        </div>
        
        <div className="mt-5 h-12 bg-zinc-200 rounded-xl w-full"></div>
      </div>
    </motion.div>
  );
};

export default VehicleSkeleton;
