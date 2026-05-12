import { motion, AnimatePresence } from "motion/react";
import { MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { MacbookHomescreen } from "./MacbookHomescreen";
import { PhoneCallNotification } from "./PhoneCallNotification";

interface SpamNotificationsScreenProps {
  onEnd: () => void;
  showPhoneCall?: boolean;
}

export function SpamNotificationsScreen({ onEnd, showPhoneCall: enablePhoneCall = true }: SpamNotificationsScreenProps) {
  const [notifications, setNotifications] = useState<Array<{ id: number; name: string; message: string; x: number; y: number }>>([]);
  const [showPhoneCall, setShowPhoneCall] = useState(false);

  const notificationData = [
    { name: "Group: Squad 💪", message: "Alex: did you reply yet?" },
    { name: "Sarah", message: "omg what happened with jamie" },
    { name: "Group: Weekend Crew", message: "Mike: have you heard back??" },
    { name: "Alex", message: "WELL?????" },
    { name: "Emma", message: "you ok? heard about jamie" },
    { name: "Group: Squad 💪", message: "Taylor: any updates?" },
    { name: "Jordan", message: "did they reply or..." },
    { name: "Group: Weekend Crew", message: "Casey: this is so stressful" },
  ];

  useEffect(() => {
    let index = 0;
    const startTime = Date.now();
    const interval = setInterval(() => {
      if (index < notificationData.length) {
        // Generate random positions for notifications
        const x = Math.random() * 60 + 5; // 5% to 65% from left
        const y = Math.random() * 60 + 5; // 5% to 65% from top
        setNotifications(prev => [...prev, { ...notificationData[index], id: startTime + index * 1000, x, y }]);
        index++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          onEnd();
        }, 2000);
      }
    }, 800);

    // Show phone call notification after 3 seconds (quicker than before)
    let phoneCallTimer: NodeJS.Timeout | undefined;
    if (enablePhoneCall) {
      phoneCallTimer = setTimeout(() => {
        setShowPhoneCall(true);
      }, 3000);
    }

    return () => {
      clearInterval(interval);
      if (phoneCallTimer) {
        clearTimeout(phoneCallTimer);
      }
    };
  }, [onEnd, enablePhoneCall]);

  const handlePhoneCallComplete = () => {
    setShowPhoneCall(false);
  };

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

      <div className="fixed inset-0 z-50 pointer-events-none">
        <AnimatePresence>
          {notifications.map((notif) => (
            <motion.div
              key={notif.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute bg-white/95 backdrop-blur-xl rounded-xl p-4 shadow-2xl border border-gray-200 max-w-[380px]"
              style={{ left: `${notif.x}%`, top: `${notif.y}%` }}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-gray-900 truncate">Messages</span>
                    <span className="text-xs text-gray-500 flex-shrink-0 ml-2">now</span>
                  </div>
                  <div className="text-sm text-gray-700 mb-0.5 truncate">{notif.name}</div>
                  <div className="text-sm text-gray-600 truncate">{notif.message}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Phone Call Notification */}
      {enablePhoneCall && showPhoneCall && <PhoneCallNotification onComplete={handlePhoneCallComplete} />}
    </div>
  );
}
