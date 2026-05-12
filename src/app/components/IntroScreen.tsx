import { motion } from "motion/react";
import { Button } from "./ui/button";

interface IntroScreenProps {
  onStart: () => void;
}

export function IntroScreen({ onStart }: IntroScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center h-screen bg-black px-8"
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center max-w-2xl"
      >
        <h1 className="text-4xl md:text-5xl text-white mb-8">
          What you're about to experience is a simulation on digital anxiety.
        </h1>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 3.5 }}
        >
          <Button
            onClick={onStart}
            className="bg-white text-black hover:bg-gray-200 px-8 py-6 text-lg rounded-full"
          >
            Start
          </Button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
