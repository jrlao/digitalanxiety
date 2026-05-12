import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";

interface NotificationPopupProps {
  visible: boolean;
}

export function NotificationPopup({ visible }: NotificationPopupProps) {
  if (!visible) return null;

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-4 right-4 z-50"
    >
      <div className="bg-white/95 backdrop-blur-xl rounded-xl p-4 shadow-2xl border border-gray-200 min-w-[320px]">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center flex-shrink-0">
            <MessageCircle className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-gray-900">Messages</span>
              <span className="text-xs text-gray-500">now</span>
            </div>
            <div className="text-sm text-gray-700 mb-0.5">Alex</div>
            <div className="text-sm text-gray-600">did jamie reply?</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
