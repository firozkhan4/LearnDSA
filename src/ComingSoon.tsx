import { motion } from "framer-motion";

export default function ComingSoon() {
  return (
    <div className="flex items-center justify-center h-full w-full pt-20">
      <motion.div
        className="text-center "
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.h1
          className="text-5xl font-extrabold mb-6"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 0.5,
            delay: 0.5,
            type: "spring",
            stiffness: 120,
          }}
        >
          🚧 Coming Soon 🚧
        </motion.h1>

        <motion.p
          className="text-lg opacity-80"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          We're working hard to bring you something amazing.
        </motion.p>

        <motion.div
          className="mt-10 w-48 h-2 bg-white/20 rounded-full mx-auto overflow-hidden"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2, ease: "easeInOut", delay: 1.5 }}
        >
          <motion.div
            className="h-full bg-gray-500 rounded-full"
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
              ease: "easeInOut",
              repeatType: "loop",
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
