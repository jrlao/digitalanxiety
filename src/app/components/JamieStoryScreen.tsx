import { motion, AnimatePresence } from "motion/react";
import { X, MoreHorizontal, Heart, Send, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import jamiePhoto from "../../imports/2fc049095dec677e8e1194a7d31c96ea.jpg";
import jamieStoryImg from "../../imports/c9e3f66bfd9f54a1e6b3c6e6823fb0a9.jpg";

interface JamieStoryScreenProps {
  onCheckBackJamie: () => void;
  onClosePhone: () => void;
}

export function JamieStoryScreen({ onCheckBackJamie, onClosePhone }: JamieStoryScreenProps) {
  const [showDialog, setShowDialog] = useState(false);
  const [notifications, setNotifications] = useState<Array<{ id: number; name: string; message: string }>>([]);
  const [isLiked, setIsLiked] = useState(false);
  const [comment, setComment] = useState("");
  const [sentComments, setSentComments] = useState<string[]>([]);
  const [showHeartAnimation, setShowHeartAnimation] = useState(false);

  const groupChatNotifications = [
    { name: "Group: Squad 💪", message: "Alex: Jamie's online rn" },
    { name: "Sarah", message: "they're literally active" },
    { name: "Group: Weekend Crew", message: "Mike: still no reply to you?" },
    { name: "Emma", message: "that's so weird they're ignoring you" },
    { name: "Group: Squad 💪", message: "Jordan: Jamie just posted" },
  ];

  useEffect(() => {
    // Show notifications
    let notifIndex = 0;
    const notifInterval = setInterval(() => {
      if (notifIndex < groupChatNotifications.length) {
        setNotifications(prev => [...prev, { ...groupChatNotifications[notifIndex], id: Date.now() + notifIndex }]);
        notifIndex++;

        // Remove notification after 3 seconds
        setTimeout(() => {
          setNotifications(prev => prev.slice(1));
        }, 3000);
      }
    }, 3000);

    // Show dialog after 8 seconds
    const dialogTimer = setTimeout(() => {
      setShowDialog(true);
    }, 5000);

    return () => {
      clearInterval(notifInterval);
      clearTimeout(dialogTimer);
    };
  }, []);

  const handleHeartClick = () => {
    if (!isLiked) {
      setIsLiked(true);
      setShowHeartAnimation(true);
      setTimeout(() => setShowHeartAnimation(false), 1000);
    }
  };

  const handleSendComment = () => {
    if (comment.trim()) {
      setSentComments([...sentComments, comment]);
      setComment("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendComment();
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black z-50 flex flex-col"
      >
        {/* Group Chat Notifications */}
        <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-[380px]">
          <AnimatePresence>
            {notifications.map((notif) => (
              <motion.div
                key={notif.id}
                initial={{ y: -100, opacity: 0, x: 100 }}
                animate={{ y: 0, opacity: 1, x: 0 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="bg-white/95 backdrop-blur-xl rounded-xl p-4 shadow-2xl border border-gray-200"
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

        {/* Story Content */}
        <div className="flex-1 relative overflow-hidden">
          <img
            src={jamieStoryImg}
            alt="Jamie's Story"
            className="w-full h-full object-cover"
          />

          {/* Heart Animation */}
          <AnimatePresence>
            {showHeartAnimation && (
              <motion.div
                initial={{ opacity: 1, scale: 0, y: 0 }}
                animate={{ opacity: 0, scale: 2, y: -100 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              >
                <Heart className="w-20 h-20 text-red-500 fill-red-500" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Top Bar */}
          <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between z-10 bg-gradient-to-b from-black/60 to-transparent">
            <div className="flex items-center gap-2">
              <img
                src={jamiePhoto}
                alt="Jamie"
                className="w-8 h-8 rounded-full object-cover border-2 border-purple-500"
              />
              <span className="text-white text-sm">Jamie 💙✨</span>
              <span className="text-zinc-400 text-sm">5m ago</span>
            </div>
            <div className="flex items-center gap-4">
              <MoreHorizontal className="w-6 h-6 text-white" />
              <X className="w-6 h-6 text-white cursor-pointer" />
            </div>
          </div>

          {/* Progress Bar */}
          <div className="absolute top-14 left-4 right-4">
            <div className="h-0.5 bg-white/30 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-white"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 5, ease: "linear" }}
              />
            </div>
          </div>

          {/* Sent Comments Floating */}
          <div className="absolute bottom-24 left-4 right-4 space-y-2 max-h-[200px] overflow-y-auto">
            {sentComments.map((msg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white/20 backdrop-blur-md rounded-full px-4 py-2 text-white text-sm inline-block"
              >
                {msg}
              </motion.div>
            ))}
          </div>

          {/* Bottom Interaction */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Send message"
                className="flex-1 bg-white/10 border border-white/30 rounded-full px-4 py-2 text-white placeholder:text-white/60 focus:outline-none focus:border-white/50"
              />
              {comment.trim() ? (
                <Send
                  onClick={handleSendComment}
                  className="w-6 h-6 text-white cursor-pointer hover:scale-110 transition-transform"
                />
              ) : (
                <Heart
                  onClick={handleHeartClick}
                  className={`w-6 h-6 cursor-pointer hover:scale-110 transition-transform ${
                    isLiked ? "text-red-500 fill-red-500" : "text-white"
                  }`}
                />
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Dialog after viewing */}
      <AlertDialog open={showDialog}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              How does it feel to not get a reply knowing they're on their phone?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={onClosePhone}
              className="bg-zinc-800 text-white hover:bg-zinc-700 border-zinc-700"
            >
              Close your phone
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={onCheckBackJamie}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Check back on Jamie
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}