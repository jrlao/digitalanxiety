import { motion, AnimatePresence } from "motion/react";
import { Phone } from "lucide-react";
import { useState, useEffect } from "react";

interface CenteredPhoneCallNotificationProps {
  onComplete: () => void;
}

export function CenteredPhoneCallNotification({ onComplete }: CenteredPhoneCallNotificationProps) {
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
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[90%] max-w-[400px]"
        >
          <div className="bg-white/95 backdrop-blur-xl rounded-xl p-6 shadow-2xl border border-gray-200">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-900 text-lg">Phone</span>
                  <span className="text-sm text-gray-500">now</span>
                </div>
                <div className="text-base text-gray-700 mb-1">Jamie</div>
                <div className="text-base text-gray-600">Incoming call...</div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
