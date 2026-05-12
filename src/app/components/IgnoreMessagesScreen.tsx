import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

interface IgnoreMessagesScreenProps {
  ignoreCount: number;
  onEnd: () => void;
}

interface FloatingMessage {
  id: number;
  text: string;
  x: number;
  y: number;
}

export function IgnoreMessagesScreen({ ignoreCount, onEnd }: IgnoreMessagesScreenProps) {
  const [messages, setMessages] = useState<FloatingMessage[]>([]);

  const messageTexts = [
    "are you gonna send it",
    "hello???",
    "you still there?",
    "why aren't you replying",
    "did i do something wrong",
    "can we talk about this",
    "please respond",
    "i'm getting worried",
    "just tell me what's going on",
    "this isn't like you",
    "are you okay?",
    "i miss talking to you",
    "did you see my message?",
    "ignoring me won't help",
    "we need to talk",
    "please...",
    "just one word",
    "anything?",
    "i'm here if you need me",
    "i don't understand",
  ];

  useEffect(() => {
    const messageCount = ignoreCount === 1 ? 8 : 20;
    const newMessages: FloatingMessage[] = [];

    for (let i = 0; i < messageCount; i++) {
      setTimeout(() => {
        const message: FloatingMessage = {
          id: Date.now() + i,
          text: messageTexts[Math.floor(Math.random() * messageTexts.length)],
          x: Math.random() * 70 + 10, // 10-80% of screen width
          y: Math.random() * 70 + 10, // 10-80% of screen height
        };
        setMessages(prev => [...prev, message]);
      }, i * (ignoreCount === 1 ? 400 : 200));
    }

    // Auto-trigger end after all messages appear
    const endTimer = setTimeout(() => {
      onEnd();
    }, messageCount * (ignoreCount === 1 ? 400 : 200) + 2000);

    return () => clearTimeout(endTimer);
  }, [ignoreCount, onEnd]);

  return (
    <div className="flex flex-col h-screen bg-black relative overflow-hidden">
      {/* Status Bar */}
      <div className="px-4 py-2 flex items-center justify-between text-white z-10">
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
      <div className="px-4 py-3 flex items-center gap-3 bg-zinc-900 border-b border-zinc-800 z-10">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center text-white">
          <span>A</span>
        </div>
        <div className="flex-1">
          <div className="text-white">Alex</div>
          <div className="text-xs text-zinc-400">online</div>
        </div>
      </div>

      {/* Floating Messages */}
      <div className="flex-1 relative">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute bg-zinc-800 text-white rounded-3xl rounded-tl-md px-4 py-2 max-w-[200px] shadow-lg"
              style={{
                left: `${message.x}%`,
                top: `${message.y}%`,
                zIndex: messages.length - index,
              }}
            >
              {message.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Input Area */}
      <div className="px-4 py-3 bg-zinc-900 border-t border-zinc-800 z-10">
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
