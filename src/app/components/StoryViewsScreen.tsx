import { motion, AnimatePresence } from "motion/react";
import { X, Heart, MoreHorizontal, Send, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { PhoneCallNotification } from "./PhoneCallNotification";
import userStoryImg from "../../imports/ecd09ca5c29d53245bf54a21abada3fd.jpg";
import userProfileImg from "../../imports/images.jpg";

interface StoryViewsScreenProps {
  onClose: () => void;
  onPhoneCallComplete?: () => void;
}

export function StoryViewsScreen({ onClose, onPhoneCallComplete }: StoryViewsScreenProps) {
  const [currentViews, setCurrentViews] = useState(47);
  const [currentLikes, setCurrentLikes] = useState(23);
  const [isLiked, setIsLiked] = useState(false);
  const [comment, setComment] = useState("");
  const [sentComments, setSentComments] = useState<string[]>([]);
  const [showHeartAnimation, setShowHeartAnimation] = useState(false);
  const [notifications, setNotifications] = useState<Array<{ id: number; name: string; message: string }>>([]);
  const [showPhoneCall, setShowPhoneCall] = useState(false);
  const [visibleViewers, setVisibleViewers] = useState<string[]>([
    "sarah_j",
    "mike_chen",
    "alex_p",
    "emma_w",
    "jordan_k",
    "taylor_m",
    "casey_r",
    "morgan_s",
  ]);

  const additionalViewers = [
    "chris_davis",
    "sam_wilson",
    "riley_brown",
    "avery_jones",
    "quinn_miller",
    "dakota_moore",
    "skyler_taylor",
    "cameron_lee",
  ];

  const groupChatNotifications = [
    { name: "Group: Squad 💪", message: "Alex: Jamie replied in the group!" },
    { name: "Sarah", message: "wait Jamie's active??" },
    { name: "Group: Weekend Crew", message: "Mike: they're texting in the group rn" },
    { name: "Emma", message: "Jamie's online but not replying to you..." },
    { name: "Group: Squad 💪", message: "Jordan: why is Jamie ignoring you" },
    { name: "Alex", message: "they just sent like 5 messages in the gc" },
  ];

  useEffect(() => {
    let viewerIndex = 0;

    const interval = setInterval(() => {
      if (Math.random() > 0.5) {
        setCurrentViews((v) => v + 1);
        
        // Add a new viewer when views increase
        if (viewerIndex < additionalViewers.length && Math.random() > 0.4) {
          setVisibleViewers(prev => [additionalViewers[viewerIndex], ...prev]);
          viewerIndex++;
        }
      }
      if (Math.random() > 0.7) {
        setCurrentLikes((l) => l + 1);
      }
    }, 3000);

    // Group chat notifications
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
    }, 4000);

    // Auto-close after 20 seconds
    const autoCloseTimer = setTimeout(() => {
      onClose();
    }, 20000);

    // Show phone call notification after 5 seconds (quicker)
    const phoneCallTimer = setTimeout(() => {
      setShowPhoneCall(true);
    }, 5000);

    return () => {
      clearInterval(interval);
      clearInterval(notifInterval);
      clearTimeout(autoCloseTimer);
      clearTimeout(phoneCallTimer);
    };
  }, [onClose]);

  const handlePhoneCallComplete = () => {
    setShowPhoneCall(false);
    // Wait 5 seconds before triggering the dialog
    setTimeout(() => {
      if (onPhoneCallComplete) {
        onPhoneCallComplete();
      }
    }, 5000);
  };

  const handleHeartClick = () => {
    if (!isLiked) {
      setIsLiked(true);
      setCurrentLikes((l) => l + 1);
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
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-50 flex flex-col"
    >
      {/* Group Chat Notifications */}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-[380px]">
        <AnimatePresence>
          {notifications.map((notif, index) => (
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
          src={userStoryImg}
          alt="Story"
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
              src={userProfileImg}
              alt="You"
              className="w-8 h-8 rounded-full object-cover border-2 border-purple-500"
            />
            <span className="text-white text-sm">Your Story</span>
            <span className="text-zinc-400 text-sm">5h</span>
          </div>
          <div className="flex items-center gap-4">
            <MoreHorizontal className="w-6 h-6 text-white" />
            <X onClick={onClose} className="w-6 h-6 text-white cursor-pointer" />
          </div>
        </div>

        {/* Progress Bar */}
        <div className="absolute top-14 left-4 right-4">
          <div className="h-0.5 bg-white/30 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-white"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 20, ease: "linear" }}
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
          <div className="flex items-center gap-2 mb-4">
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

      {/* Swipe Up - Story Stats */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="bg-zinc-900 rounded-t-3xl p-6 max-h-[60vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <motion.div
              key={currentViews}
              initial={{ scale: 1.2, color: "#3b82f6" }}
              animate={{ scale: 1, color: "#ffffff" }}
              className="text-3xl text-white mb-1"
            >
              {currentViews}
            </motion.div>
            <div className="text-zinc-400 text-sm">Views</div>
          </div>
          <div>
            <motion.div
              key={currentLikes}
              initial={{ scale: 1.2, color: "#ef4444" }}
              animate={{ scale: 1, color: "#ffffff" }}
              className="text-3xl text-white mb-1"
            >
              {currentLikes}
            </motion.div>
            <div className="text-zinc-400 text-sm">Likes</div>
          </div>
        </div>

        <div className="text-white mb-4">Viewers</div>

        <div className="space-y-3">
          {visibleViewers.map((username, index) => (
            <motion.div
              key={username}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <img
                  src={`https://i.pravatar.cc/150?u=${username}`}
                  alt={username}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="text-white">{username}</span>
              </div>
              {index < 3 && <Heart className="w-5 h-5 text-red-500 fill-red-500" />}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Phone Call Notification */}
      {showPhoneCall && <PhoneCallNotification onComplete={handlePhoneCallComplete} />}
    </motion.div>
  );
}