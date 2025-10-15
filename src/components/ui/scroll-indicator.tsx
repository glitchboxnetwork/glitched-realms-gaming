import { motion } from "framer-motion";

const ScrollIndicator = () => {
  return (
    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2">
      {/* Mouse Icon */}
      <motion.div
        className="w-8 h-12 border-2 border-white/40 rounded-full flex justify-center pt-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        {/* Scroll Wheel */}
        <motion.div
          className="w-1.5 h-2.5 bg-white/60 rounded-full"
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>
      
      {/* Scroll Text */}
      <motion.p
        className="text-white/50 text-xs uppercase tracking-wider"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        Scroll
      </motion.p>
    </div>
  );
};

export default ScrollIndicator;
