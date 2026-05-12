import { motion } from "motion/react";
import { useEffect } from "react";
import { MacbookHomescreen } from "./MacbookHomescreen";

interface EmptySpamScreenProps {
  onEnd: () => void;
}

export function EmptySpamScreen({ onEnd }: EmptySpamScreenProps) {
  useEffect(() => {
    // Show empty screen for 2 seconds then trigger phone call
    const timer = setTimeout(() => {
      onEnd();
    }, 2000);

    return () => clearTimeout(timer);
  }, [onEnd]);

  return (
    <div className="relative w-full h-screen">
      <motion.div
        animate={{
          filter: [
            "grayscale(0%)",
            "grayscale(100%)",
            "grayscale(0%)",
            "grayscale(100%)",
            "grayscale(80%)",
          ],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: "mirror",
        }}
      >
        <MacbookHomescreen glitch={false} />
      </motion.div>
    </div>
  );
}
