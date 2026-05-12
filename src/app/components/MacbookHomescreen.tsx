import { motion, AnimatePresence } from "motion/react";
import { Search, Wifi, Battery, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";

interface MacbookHomescreenProps {
  glitch?: boolean;
  showNotifications?: boolean;
}

export function MacbookHomescreen({ glitch = false, showNotifications = true }: MacbookHomescreenProps) {
  const [notifications, setNotifications] = useState<string[]>([]);

  const notificationMessages = [
    "did you send it?",
    "are you okay?",
    "what happened?",
    "hello??",
    "just do it already",
    "u overthinking again?",
  ];

  useEffect(() => {
    if (!glitch && showNotifications) {
      // Start showing notifications after a brief delay
      const timers = notificationMessages.map((msg, index) => {
        return setTimeout(() => {
          setNotifications(prev => [...prev, msg]);
        }, (index + 1) * 1500);
      });

      return () => timers.forEach(timer => clearTimeout(timer));
    }
  }, [glitch, showNotifications]);

  const apps = [
    { name: "Messages", color: "from-green-500 to-green-600" },
    { name: "Instagram", color: "from-purple-500 to-pink-500" },
    { name: "Safari", color: "from-blue-400 to-cyan-500" },
    { name: "Notes", color: "from-yellow-300 to-yellow-400" },
    { name: "Mail", color: "from-blue-500 to-blue-600" },
    { name: "Music", color: "from-pink-500 to-red-500" },
    { name: "Photos", color: "from-yellow-400 to-orange-500" },
    { name: "Calendar", color: "from-red-500 to-red-600" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        ...(glitch && {
          x: [0, -10, 10, -5, 5, 0],
          filter: [
            "hue-rotate(0deg)",
            "hue-rotate(90deg)",
            "hue-rotate(180deg)",
            "hue-rotate(90deg)",
            "hue-rotate(0deg)",
          ],
        })
      }}
      transition={glitch ? {
        duration: 0.5,
        repeat: 2,
        repeatDelay: 0.3,
      } : {}}
      className="w-full h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex flex-col relative"
    >
      {glitch && (
        <>
          <motion.div
            className="absolute inset-0 bg-red-500 mix-blend-screen opacity-30"
            animate={{
              opacity: [0, 0.3, 0, 0.5, 0],
              x: [0, -5, 5, -3, 0],
            }}
            transition={{
              duration: 0.5,
              repeat: 2,
              repeatDelay: 0.3,
            }}
          />
          <motion.div
            className="absolute inset-0 bg-cyan-500 mix-blend-screen opacity-30"
            animate={{
              opacity: [0, 0.3, 0, 0.5, 0],
              x: [0, 5, -5, 3, 0],
            }}
            transition={{
              duration: 0.5,
              repeat: 2,
              repeatDelay: 0.3,
            }}
          />
        </>
      )}

      {/* Notifications */}
      <div className="absolute top-8 right-4 z-50 flex flex-col gap-2 max-w-[350px]">
        <AnimatePresence>
          {notifications.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ x: 400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 400, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
              className="bg-white/95 backdrop-blur-xl rounded-xl p-4 shadow-2xl border border-gray-200"
              style={{ marginTop: index > 0 ? '-8px' : '0' }}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-gray-900">Messages</span>
                    <span className="text-xs text-gray-500">now</span>
                  </div>
                  <div className="text-sm text-gray-700 mb-0.5">Friends</div>
                  <div className="text-sm text-gray-600">{msg}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Menu Bar */}
      <div className="h-6 bg-black/20 backdrop-blur-xl flex items-center justify-between px-4 text-white text-xs">
        <div className="flex items-center gap-4">
          <span className="font-semibold"></span>
          <span>Finder</span>
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
        </div>
        <div className="flex items-center gap-3">
          <Battery className="w-4 h-4" />
          <Wifi className="w-4 h-4" />
          <span>Thu Apr 16</span>
          <span>9:41 PM</span>
        </div>
      </div>

      {/* Desktop */}
      <div className="flex-1 p-8">
        <div className="grid grid-cols-6 gap-6 content-start">
          {apps.map((app, index) => (
            <motion.div
              key={app.name}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center gap-2"
            >
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${app.color} shadow-lg`}
              />
              <span className="text-white text-xs text-center drop-shadow-lg">
                {app.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Dock */}
      <div className="flex justify-center pb-2">
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white/20 backdrop-blur-2xl rounded-2xl px-4 py-3 flex items-center gap-3 border border-white/30"
        >
          {apps.slice(0, 6).map((app) => (
            <div
              key={app.name}
              className={`w-14 h-14 rounded-xl bg-gradient-to-br ${app.color} shadow-lg hover:scale-110 transition-transform cursor-pointer`}
            />
          ))}
          <div className="w-px h-12 bg-white/30 mx-1" />
          <div className="w-14 h-14 rounded-xl bg-zinc-800/50 backdrop-blur-sm flex items-center justify-center">
            <div className="w-8 h-8 rounded bg-zinc-600/50" />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
