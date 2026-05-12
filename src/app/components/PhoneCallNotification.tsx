import { motion, AnimatePresence } from "motion/react";
import { Phone } from "lucide-react";
import { useState, useEffect } from "react";

interface PhoneCallNotificationProps {
  onComplete: () => void;
}

export function PhoneCallNotification({ onComplete }: PhoneCallNotificationProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Show for 1500ms then disappear
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => {
        onComplete();
      }, 300); // Wait for animation to complete
    }, 1500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-[400px]"
        >
          <div className="bg-white/95 backdrop-blur-xl rounded-xl p-4 shadow-2xl border border-gray-200">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-gray-900 truncate">Phone</span>
                  <span className="text-xs text-gray-500 flex-shrink-0 ml-2">now</span>
                </div>
                <div className="text-sm text-gray-700 mb-0.5 truncate">Jamie</div>
                <div className="text-sm text-gray-600 truncate">Incoming call...</div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
