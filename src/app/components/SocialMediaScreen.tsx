import { motion, AnimatePresence } from "motion/react";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, MapPin, AlertTriangle } from "lucide-react";
import { useState, useEffect, useRef } from "react";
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

interface SocialMediaScreenProps {
  onCheckStory: () => void;
  onBackToJamie?: () => void;
  onCheckJamieStory?: () => void;
}

interface Post {
  id: number;
  username: string;
  image: string;
  caption: string;
  likes: number;
  type: 'aesthetic' | 'couple' | 'targeted' | 'ad';
  adText?: string;
}

export function SocialMediaScreen({ onCheckStory, onBackToJamie, onCheckJamieStory }: SocialMediaScreenProps) {
  const [scrollY, setScrollY] = useState(0);
  const [showNotification1, setShowNotification1] = useState(false);
  const [showNotification2Dialog, setShowNotification2Dialog] = useState(false);
  const [showChoiceDialog, setShowChoiceDialog] = useState(false);
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());
  const [heartAnimations, setHeartAnimations] = useState<Set<number>>(new Set());
  const [currentTime, setCurrentTime] = useState("2:14 AM");
  const [posts, setPosts] = useState<Post[]>([]);
  const [showCommentsFor, setShowCommentsFor] = useState<number | null>(null);
  const [jamieNotifications, setJamieNotifications] = useState<Array<{ id: number; message: string }>>([]);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const jamieNotifMessages = [
    "Did Jamie reply yet?",
    "Check on Jamie?",
    "Still no reply from Jamie...",
    "Maybe check if Jamie responded?",
    "Has Jamie texted back?",
    "Any update from Jamie?",
  ];

  useEffect(() => {
    generateInitialPosts();

    // Start Jamie notification loop
    let notifIndex = 0;
    const jamieNotifInterval = setInterval(() => {
      const message = jamieNotifMessages[notifIndex % jamieNotifMessages.length];
      setJamieNotifications(prev => [...prev, { id: Date.now(), message }]);
      notifIndex++;
      
      // Remove notification after 3 seconds
      setTimeout(() => {
        setJamieNotifications(prev => prev.slice(1));
      }, 3000);
    }, 6000);

    return () => clearInterval(jamieNotifInterval);
  }, []);

  const generateInitialPosts = () => {
    const initialPosts: Post[] = [
      {
        id: 1,
        username: "minimalist_cafe",
        image: "https://images.unsplash.com/photo-1722851162563-0e5fcb677911?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBtaW5pbWFsJTIwYWVzdGhldGljfGVufDF8fHx8MTc3MjY0Njk0OHww&ixlib=rb-4.1.0&q=80&w=1080",
        caption: "morning vibes ☕",
        likes: 234,
        type: 'aesthetic'
      },
      {
        id: 2,
        username: "urban_nights",
        image: "https://images.unsplash.com/photo-1575260526066-cac1342382ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc3RyZWV0JTIwbmlnaHQlMjB1cmJhbnxlbnwxfHx8fDE3NzI2NzMyNDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
        caption: "neon dreams",
        likes: 456,
        type: 'aesthetic'
      },
      {
        id: 3,
        username: "foodie_lens",
        image: "https://images.unsplash.com/photo-1565020764063-00af30f184cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcGhvdG9ncmFwaHklMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NzI1ODU2MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
        caption: "food art",
        likes: 189,
        type: 'aesthetic'
      },
    ];
    setPosts(initialPosts);
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollTop = e.currentTarget.scrollTop;
    setScrollY(scrollTop);

    // Time progression based on scroll
    if (scrollTop > 500 && currentTime === "2:14 AM") {
      setCurrentTime("2:52 AM");
    } else if (scrollTop > 1500 && currentTime === "2:52 AM") {
      setCurrentTime("3:37 AM");
    }

    // Add more posts as user scrolls
    if (scrollTop > 400 && posts.length === 3) {
      addCouplePosts();
    } else if (scrollTop > 1000 && posts.length < 10) {
      addTargetedPosts();
    }
  };

  const addCouplePosts = () => {
    const couplePosts: Post[] = [
      {
        id: 4,
        username: "Sponsored",
        image: "",
        caption: "",
        likes: 0,
        type: 'ad',
        adText: "Seen at 2:13 AM?"
      },
      {
        id: 5,
        username: "relationship_things",
        image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBoYW5kcyUyMGhvbGRpbmd8ZW58MXx8fHwxNzQ0OTE0MTc5fDA&ixlib=rb-4.1.0&q=80&w=1080",
        caption: "if they wanted to they would 💕",
        likes: 2341,
        type: 'couple'
      },
      {
        id: 6,
        username: "soft_moments",
        image: "https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjb3VwbGUlMjBraXNzaW5nfGVufDF8fHx8MTc0NDkxNDIxOXww&ixlib=rb-4.1.0&q=80&w=1080",
        caption: "this is what you deserve",
        likes: 1876,
        type: 'couple'
      },
    ];
    setPosts(prev => [...prev, ...couplePosts]);
  };

  const addTargetedPosts = () => {
    const targetedPosts: Post[] = [
      {
        id: 7,
        username: "Sponsored",
        image: "",
        caption: "",
        likes: 0,
        type: 'ad',
        adText: "Stop overthinking texts. Try our app."
      },
      {
        id: 8,
        username: "reality_check",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBsb29raW5nJTIwc2FkfGVufDF8fHx8MTc0NDkxNDI3MHww&ixlib=rb-4.1.0&q=80&w=1080",
        caption: "stop waiting for people who don't text back",
        likes: 5432,
        type: 'targeted'
      },
      {
        id: 9,
        username: "therapy_thoughts",
        image: "https://images.unsplash.com/photo-1509909756405-be0199881695?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0JTIwbWVzc2FnZSUyMHBob25lfGVufDF8fHx8MTc0NDkxNDMxMXww&ixlib=rb-4.1.0&q=80&w=1080",
        caption: "double texting is embarrassing. know your worth.",
        likes: 8765,
        type: 'targeted'
      },
      {
        id: 10,
        username: "Sponsored",
        image: "",
        caption: "",
        likes: 0,
        type: 'ad',
        adText: "Who's watching your profile? Find out now."
      },
    ];
    setPosts(prev => [...prev, ...targetedPosts]);
  };

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setShowNotification1(true);

      const timer2 = setTimeout(() => {
        setShowNotification1(false);
        setShowNotification2Dialog(true);
      }, 5000);

      return () => clearTimeout(timer2);
    }, 10000);

    return () => clearTimeout(timer1);
  }, []);

  const handleNotification2Close = () => {
    setShowNotification2Dialog(false);
    setShowChoiceDialog(true);
  };

  const handleStayOnInstagram = () => {
    setShowChoiceDialog(false);
  };

  const handleGoBackToJamie = () => {
    setShowChoiceDialog(false);
    if (onBackToJamie) {
      onBackToJamie();
    }
  };

  const handleHeartClick = (postIndex: number) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postIndex)) {
        newSet.delete(postIndex);
      } else {
        newSet.add(postIndex);
        triggerHeartAnimation(postIndex);
      }
      return newSet;
    });
  };

  const handleDoubleClick = (postIndex: number) => {
    if (!likedPosts.has(postIndex)) {
      setLikedPosts(prev => new Set(prev).add(postIndex));
      triggerHeartAnimation(postIndex);
    }
  };

  const triggerHeartAnimation = (postIndex: number) => {
    setHeartAnimations(prev => new Set(prev).add(postIndex));
    setTimeout(() => {
      setHeartAnimations(prev => {
        const newSet = new Set(prev);
        newSet.delete(postIndex);
        return newSet;
      });
    }, 1000);
  };

  return (
    <div className="flex flex-col h-screen bg-black">
      {/* Jamie Update Notifications */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 w-[90%] max-w-[400px]">
        <AnimatePresence>
          {jamieNotifications.map((notif) => (
            <motion.div
              key={notif.id}
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="bg-white/95 backdrop-blur-xl rounded-xl p-3 shadow-2xl border border-gray-200"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center flex-shrink-0 text-white text-sm">
                  ?
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-gray-900 truncate">Jamie Update</span>
                    <span className="text-xs text-gray-500 flex-shrink-0 ml-2">now</span>
                  </div>
                  <div className="text-sm text-gray-600 truncate">{notif.message}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Notification 1 */}
      <AnimatePresence>
        {showNotification1 && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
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
                  <div className="text-sm text-gray-600">did you reply to jamie?</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notification 2 Dialog */}
      <AlertDialog open={showNotification2Dialog}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              Did the notification make you anxious thinking it was Jamie?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction
              onClick={handleNotification2Close}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Choice Dialog */}
      <AlertDialog open={showChoiceDialog}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              What do you want to do?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400">
              Continue scrolling or check if Jamie replied?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={handleStayOnInstagram}
              className="bg-zinc-800 text-white hover:bg-zinc-700 border-zinc-700"
            >
              Stay on Instagram
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleGoBackToJamie}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Go back to Jamie
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Comments Dialog */}
      <AlertDialog open={showCommentsFor !== null}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800 max-h-[70vh] overflow-y-auto">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">Comments</AlertDialogTitle>
          </AlertDialogHeader>
          <div className="space-y-4 py-4">
            <div className="text-zinc-400 text-sm">
              <span className="text-white">user_123</span> why do people post stuff like this
            </div>
            <div className="text-zinc-400 text-sm">
              <span className="text-white">anxiety_relief</span> if you're reading this you deserve better
            </div>
            <div className="text-zinc-400 text-sm">
              <span className="text-white">random_person</span> this is literally me rn
            </div>
            <div className="text-zinc-400 text-sm">
              <span className="text-white">overthinking_hours</span> stop comparing yourself to strangers online
            </div>
          </div>
          <AlertDialogFooter>
            <AlertDialogAction
              onClick={() => setShowCommentsFor(null)}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Close
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Top Bar */}
      <div className="px-4 py-3 flex items-center justify-between bg-black border-b border-zinc-800 sticky top-0 z-10">
        <div className="text-2xl text-white">Instagram</div>
        <div className="absolute left-1/2 -translate-x-1/2 text-xs text-zinc-400">{currentTime}</div>
        <div className="flex items-center gap-4">
          <Heart className="w-6 h-6 text-white" />
          <MessageCircle className="w-6 h-6 text-white" />
        </div>
      </div>

      {/* Stories */}
      <div className="px-4 py-3 flex gap-3 overflow-x-auto bg-black border-b border-zinc-800">
        <div className="flex flex-col items-center gap-1 min-w-[70px]">
          <div
            onClick={onCheckStory}
            className="w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 p-[2px] cursor-pointer"
          >
            <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600" />
            </div>
          </div>
          <span className="text-xs text-white">Your story</span>
        </div>
        <div className="flex flex-col items-center gap-1 min-w-[70px]">
          <div
            onClick={onCheckJamieStory}
            className="w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 p-[2px] cursor-pointer"
          >
            <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-green-500 to-teal-600" />
            </div>
          </div>
          <span className="text-xs text-white">Jamie</span>
        </div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex flex-col items-center gap-1 min-w-[70px]">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-zinc-700 to-zinc-600 p-[2px]">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-zinc-600 to-zinc-700" />
              </div>
            </div>
            <span className="text-xs text-zinc-400">user{i}</span>
          </div>
        ))}
      </div>

      {/* Feed */}
      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto" onScroll={handleScroll}>
        {posts.map((post) => (
          post.type === 'ad' ? (
            <motion.div
              key={post.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="my-4 px-4"
            >
              <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 text-center">
                <div className="text-xs text-zinc-500 mb-2">Sponsored</div>
                <div className="text-white text-lg mb-2">{post.adText}</div>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm hover:bg-blue-700">
                  Learn More
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={post.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: post.id * 0.1 }}
              className="mb-4"
            >
              {/* Post Header */}
              <div className="px-4 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src={`https://i.pravatar.cc/150?u=${post.username}`}
                    alt={post.username}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-white text-sm">{post.username}</span>
                </div>
                <MoreHorizontal className="w-5 h-5 text-white" />
              </div>

              {/* Post Image */}
              <div
                className="relative w-full aspect-square cursor-pointer"
                onDoubleClick={() => handleDoubleClick(post.id)}
              >
                <img
                  src={post.image}
                  alt={`Post ${post.id}`}
                  className="w-full h-full object-cover"
                />

                {/* Double-tap heart animation */}
                <AnimatePresence>
                  {heartAnimations.has(post.id) && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1.2 }}
                      exit={{ opacity: 0, scale: 1.5 }}
                      transition={{ duration: 0.5 }}
                      className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                      <Heart className="w-24 h-24 text-white fill-white drop-shadow-lg" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Post Actions */}
              <div className="px-4 py-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-4">
                    <Heart
                      className={`w-6 h-6 cursor-pointer transition-all ${
                        likedPosts.has(post.id)
                          ? "text-red-500 fill-red-500 scale-110"
                          : "text-white hover:text-gray-400"
                      }`}
                      onClick={() => handleHeartClick(post.id)}
                    />
                    <MessageCircle
                      className="w-6 h-6 text-white cursor-pointer hover:text-gray-400"
                      onClick={() => setShowCommentsFor(post.id)}
                    />
                    <Send className="w-6 h-6 text-white" />
                  </div>
                  <Bookmark className="w-6 h-6 text-white" />
                </div>
                <div className="text-white text-sm mb-1">
                  {post.likes + (likedPosts.has(post.id) ? 1 : 0)} likes
                </div>
                <div className="text-zinc-400 text-sm">
                  <span className="text-white">{post.username}</span> {post.caption}
                </div>
              </div>
            </motion.div>
          )
        ))}

        {/* Follow Suggestions */}
        {posts.length > 6 && (
          <div className="px-4 py-6 border-t border-zinc-800">
            <div className="text-white text-sm mb-4">Suggestions For You</div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-teal-600" />
                  <div>
                    <div className="text-white text-sm">Jamie</div>
                    <div className="text-zinc-500 text-xs">Suggested for you</div>
                  </div>
                </div>
                <button className="text-blue-500 text-sm">Follow</button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-red-600" />
                  <div>
                    <div className="text-white text-sm">jamie_backup</div>
                    <div className="text-zinc-500 text-xs">Followed by Alex</div>
                  </div>
                </div>
                <button className="text-blue-500 text-sm">Follow</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Nav */}
      <div className="px-4 py-3 flex items-center justify-around bg-black border-t border-zinc-800">
        <div className="w-6 h-6 bg-white" style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }} />
        <div className="w-6 h-6 border-2 border-white rounded-sm" />
        <div className="w-6 h-6 bg-white rounded-full" />
        <Heart className="w-6 h-6 text-white" />
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600" />
      </div>
    </div>
  );
}