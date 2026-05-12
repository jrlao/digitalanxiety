import { motion } from "motion/react";
import { useState, useEffect } from "react";

interface Message {
  from: "me" | "friend";
  text: string;
  delay: number;
}

export function FriendMessageScreen() {
  const [visibleMessages, setVisibleMessages] = useState<number>(0);

  const messages: Message[] = [
    { from: "friend", text: "Did you send it?", delay: 0 },
    { from: "me", text: "no not yet", delay: 1500 },
    { from: "friend", text: "how are you feeling?", delay: 2000 },
    { from: "me", text: "I'm stressed, I don't know if I wanna send it or not", delay: 1500 },
    { from: "friend", text: "I'm here if you need anything, but I think you should send it", delay: 2000 },
    { from: "me", text: "ill think about it", delay: 1800 },
  ];

  useEffect(() => {
    let currentIndex = 0;
    let timeoutId: NodeJS.Timeout;

    const showNextMessage = () => {
      if (currentIndex < messages.length) {
        setVisibleMessages(currentIndex + 1);
        currentIndex++;
        timeoutId = setTimeout(showNextMessage, messages[currentIndex - 1]?.delay || 1500);
      }
    };

    showNextMessage();

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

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
        <span className="text-sm">9:41 PM</span>
        <div className="w-6"></div>
      </div>

      {/* Chat Header */}
      <div className="px-4 py-3 flex items-center gap-3 bg-zinc-900 border-b border-zinc-800">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center text-white">
          <span>A</span>
        </div>
        <div className="flex-1">
          <div className="text-white">Alex</div>
          <div className="text-xs text-zinc-400">online</div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 px-4 py-6 overflow-y-auto">
        {messages.slice(0, visibleMessages).map((message, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${message.from === "me" ? "justify-end" : "justify-start"} mb-3`}
          >
            <div
              className={`${
                message.from === "me"
                  ? "bg-blue-600 text-white rounded-3xl rounded-tr-md"
                  : "bg-zinc-800 text-white rounded-3xl rounded-tl-md"
              } px-4 py-2 max-w-[70%]`}
            >
              {message.text}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Input Area */}
      <div className="px-4 py-3 bg-zinc-900 border-t border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-zinc-800 rounded-full px-4 py-2 text-zinc-500">
            iMessage
          </div>
          <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-500">
            ↑
          </div>
        </div>
      </div>
    </div>
  );
}