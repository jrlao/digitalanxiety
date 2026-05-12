import { motion } from "motion/react";
import { Check } from "lucide-react";
import { useState, useEffect } from "react";
import jamiePhoto from "../../imports/2fc049095dec677e8e1194a7d31c96ea.jpg";

interface TextMessageScreenProps {
  showMessage: boolean;
  showDelivered: boolean;
  showSeen: boolean;
  showTyping: boolean;
  time?: string;
}

export function TextMessageScreen({
  showMessage,
  showDelivered,
  showSeen,
  showTyping,
  time = "9:41 PM",
}: TextMessageScreenProps) {
  const [showCursor, setShowCursor] = useState(false);

  useEffect(() => {
    // Show cursor after 6-8 second delay when first loading
    if (!showMessage) {
      const timer = setTimeout(() => {
        setShowCursor(true);
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [showMessage]);

  return (
    <div className="flex flex-col h-screen bg-black">
      {/* Status Bar */}
      <div className="px-4 py-2 flex items-center justify-between text-white">
        <div className="flex items-center gap-1">
          <div className="w-1 h-1 rounded-full bg-white"></div>
          <div className="w-1 h-1 rounded-full bg-white"></div>
          <div className="w-1 h-1 rounded-full bg-white"></div>
          <div className="w-1 h-1 rounded-full bg-white"></div>
          <div className="w-1 h-1 rounded-full bg-white/40"></div>
        </div>
        <span className="text-sm">{time}</span>
        <div className="w-6"></div>
      </div>

      {/* Chat Header */}
      <div className="px-4 py-3 flex items-center gap-3 bg-zinc-900 border-b border-zinc-800">
        <img
          src={jamiePhoto}
          alt="Jamie"
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="text-white">Jamie 💙✨</div>
          <div className="text-xs text-zinc-400">
            {showTyping ? "typing..." : "online"}
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 px-4 py-6 overflow-y-auto">
        {showMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-end mb-2"
          >
            <div className="bg-blue-600 text-white px-4 py-2 rounded-3xl rounded-tr-md max-w-[70%]">
              can we talk
            </div>
          </motion.div>
        )}

        {showDelivered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-end mb-4"
          >
            <div className="text-xs text-zinc-500 flex items-center gap-1">
              Delivered
              {showSeen && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="flex items-center gap-0.5"
                >
                  <Check className="w-3 h-3 text-blue-500" />
                  Read
                </motion.span>
              )}
            </div>
          </motion.div>
        )}

        {showTyping && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex justify-start"
          >
            <div className="bg-zinc-800 px-4 py-3 rounded-3xl rounded-tl-md">
              <div className="flex gap-1">
                <motion.div
                  className="w-2 h-2 bg-zinc-500 rounded-full"
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.6,
                    delay: 0,
                  }}
                />
                <motion.div
                  className="w-2 h-2 bg-zinc-500 rounded-full"
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.6,
                    delay: 0.2,
                  }}
                />
                <motion.div
                  className="w-2 h-2 bg-zinc-500 rounded-full"
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.6,
                    delay: 0.4,
                  }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <div className="px-4 py-3 bg-zinc-900 border-t border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-zinc-800 rounded-full px-4 py-2 text-zinc-500 relative">
            iMessage
            {showCursor && !showMessage && (
              <motion.div
                className="absolute top-1/2 left-4 w-0.5 h-4 bg-blue-500 -translate-y-1/2"
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 1 }}
              />
            )}
          </div>
          <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-500">
            ↑
          </div>
        </div>
      </div>
    </div>
  );
}