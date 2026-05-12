import { motion, AnimatePresence } from "motion/react";
import { AlertTriangle, Clock, Eye } from "lucide-react";
import { useState, useEffect } from "react";

interface RandomAnxietyPopupProps {
  visible: boolean;
}

const anxietyMessages = [
  { icon: Eye, text: "Jamie is active now" },
  { icon: Clock, text: "Last seen 2 minutes ago" },
  { icon: AlertTriangle, text: "Read 15 minutes ago" },
  { icon: Eye, text: "Typing..." },
  { icon: Clock, text: "Jamie viewed your story" },
];

export function RandomAnxietyPopup({ visible }: RandomAnxietyPopupProps) {
  const [message, setMessage] = useState(anxietyMessages[0]);

  useEffect(() => {
    if (visible) {
      const randomMessage = anxietyMessages[Math.floor(Math.random() * anxietyMessages.length)];
      setMessage(randomMessage);
    }
  }, [visible]);

  const Icon = message.icon;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="anxiety-popup"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          className="fixed top-16 left-1/2 -translate-x-1/2 z-50"
        >
          <div className="bg-zinc-900/95 backdrop-blur-xl rounded-xl p-4 shadow-2xl border border-zinc-700 min-w-[280px]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-white">{message.text}</div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
