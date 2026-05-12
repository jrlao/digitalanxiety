import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./components/ui/alert-dialog";
import { IntroScreen } from "./components/IntroScreen";
import { TextMessageScreen } from "./components/TextMessageScreen";
import { SocialMediaScreen } from "./components/SocialMediaScreen";
import { StoryViewsScreen } from "./components/StoryViewsScreen";
import { MacbookHomescreen } from "./components/MacbookHomescreen";
import { NotificationPopup } from "./components/NotificationPopup";
import { FriendMessageScreen } from "./components/FriendMessageScreen";
import { SpamNotificationsScreen } from "./components/SpamNotificationsScreen";
import { EmptySpamScreen } from "./components/EmptySpamScreen";
import { CenteredPhoneCallNotification } from "./components/CenteredPhoneCallNotification";
import { IgnoreMessagesScreen } from "./components/IgnoreMessagesScreen";
import { JamieStoryScreen } from "./components/JamieStoryScreen";
import { RandomAnxietyPopup } from "./components/RandomAnxietyPopup";

type AppState =
  | "intro"
  | "initial"
  | "confirm-send"
  | "macbook-home"
  | "notification-show"
  | "friend-reply-dialog"
  | "check-jamie-dialog"
  | "friend-messages"
  | "friend-messages-end"
  | "push-through-dialog"
  | "spam-notifications"
  | "spam-notifications-end"
  | "spam-from-regret"
  | "spam-from-regret-end"
  | "spam-from-regret-phone-call"
  | "spam-from-regret-call-dialog"
  | "spam-from-regret-answer-reason"
  | "spam-from-regret-answer-desktop"
  | "spam-from-regret-no-answer-anxiety"
  | "spam-from-regret-no-answer-desktop"
  | "regret-dialog"
  | "phone-call-no-regret"
  | "phone-call-dialog-regret"
  | "whats-on-mind-final"
  | "whats-on-mind-regret"
  | "anxiety-check-dialog"
  | "no-send-end"
  | "ignore-messages-1"
  | "ignore-messages-2"
  | "ignore-final-dialog"
  | "not-sent-final-reflection"
  | "message-sent"
  | "delivered"
  | "seen"
  | "typing"
  | "waiting-dialog"
  | "waiting-continues"
  | "waiting-final"
  | "social-media"
  | "back-to-jamie"
  | "story-views"
  | "story-views-phone-call"
  | "story-views-answer-dialog"
  | "story-views-answer-reason"
  | "story-views-answer-desktop"
  | "story-views-no-answer-anxiety"
  | "story-views-no-answer-desktop"
  | "story-views-continue-instagram"
  | "jamie-story"
  | "jamie-check-back"
  | "jamie-check-back-dialog"
  | "instagram-close-phone-reflection"
  | "final-question"
  | "no-reply-morning"
  | "what-to-do-dialog"
  | "check-again-result"
  | "ending-sequence"
  | "regret-ending-sequence";

export default function App() {
  const [state, setState] = useState<AppState>("intro");
  const [showMessage, setShowMessage] = useState(false);
  const [showDelivered, setShowDelivered] = useState(false);
  const [showSeen, setShowSeen] = useState(false);
  const [showTyping, setShowTyping] = useState(false);
  const [waitCount, setWaitCount] = useState(0);
  const [showNotification, setShowNotification] = useState(false);
  const [showAnxietyPopup, setShowAnxietyPopup] = useState(false);
  const typingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const inactivityTimerRef = useRef<NodeJS.Timeout | null>(null);
  const anxietyPopupIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (state === "initial") {
      setState("confirm-send");
    }
  }, [state]);

  useEffect(() => {
    if (state === "message-sent") {
      setShowMessage(true);
      
      setTimeout(() => {
        setState("delivered");
        setShowDelivered(true);
      }, 1000);
    }
  }, [state]);

  useEffect(() => {
    if (state === "delivered") {
      setTimeout(() => {
        setState("seen");
        setShowSeen(true);
      }, 2000);
    }
  }, [state]);

  useEffect(() => {
    if (state === "seen") {
      setTimeout(() => {
        setState("typing");
        startTypingLoop();
      }, 1500);
    }
  }, [state]);

  useEffect(() => {
    if (state === "typing" || state === "waiting-continues") {
      startTypingLoop();
      
      const dialogTimeout = setTimeout(() => {
        stopTypingLoop();
        setState("waiting-dialog");
      }, 8000);

      return () => {
        clearTimeout(dialogTimeout);
        stopTypingLoop();
      };
    }
  }, [state]);

  useEffect(() => {
    if (state === "macbook-glitch") {
      setTimeout(() => {
        setState("notification-show");
        setShowNotification(true);
        
        setTimeout(() => {
          setState("friend-reply-dialog");
        }, 3000);
      }, 1500);
    }
  }, [state]);

  useEffect(() => {
    if (state === "friend-messages") {
      setTimeout(() => {
        setState("push-through-dialog");
      }, 10000);
    }
  }, [state]);

  useEffect(() => {
    if (state === "spam-from-regret-answer-desktop" || state === "spam-from-regret-no-answer-desktop") {
      setTimeout(() => {
        setState("whats-on-mind-regret");
      }, 1000);
    }
  }, [state]);

  useEffect(() => {
    if (state === "story-views-answer-desktop" || state === "story-views-no-answer-desktop") {
      setTimeout(() => {
        setState("whats-on-mind-regret");
      }, 1000);
    }
  }, [state]);

  // Inactivity timer - refresh after 1 minute of no interaction
  useEffect(() => {
    const resetTimer = () => {
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
      }
      // Set new timer for 1 minute (60000 ms)
      inactivityTimerRef.current = setTimeout(() => {
        window.location.reload();
      }, 60000);
    };

    // Reset timer on any user interaction
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    events.forEach(event => {
      document.addEventListener(event, resetTimer);
    });

    // Initial timer
    resetTimer();

    return () => {
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
      }
      events.forEach(event => {
        document.removeEventListener(event, resetTimer);
      });
    };
  }, []);

  // Random anxiety popups throughout certain states
  useEffect(() => {
    const anxietyStates: AppState[] = [
      "typing",
      "waiting-continues",
      "waiting-dialog",
      "social-media",
      "story-views",
      "jamie-story",
      "message-sent",
      "delivered",
      "seen"
    ];

    if (anxietyStates.includes(state)) {
      const showRandomPopup = () => {
        if (Math.random() > 0.6) { // 40% chance
          setShowAnxietyPopup(true);
          setTimeout(() => {
            setShowAnxietyPopup(false);
          }, 3000);
        }
      };

      // Show popup randomly between 5-15 seconds
      const randomDelay = Math.random() * 10000 + 5000;
      anxietyPopupIntervalRef.current = setTimeout(showRandomPopup, randomDelay);

      return () => {
        if (anxietyPopupIntervalRef.current) {
          clearTimeout(anxietyPopupIntervalRef.current);
        }
      };
    }
  }, [state]);

  const startTypingLoop = () => {
    stopTypingLoop();
    
    const runTypingCycle = () => {
      setShowTyping(true);
      setTimeout(() => {
        setShowTyping(false);
      }, 2500);
    };

    runTypingCycle();
    typingIntervalRef.current = setInterval(runTypingCycle, 4000);
  };

  const stopTypingLoop = () => {
    if (typingIntervalRef.current) {
      clearInterval(typingIntervalRef.current);
      typingIntervalRef.current = null;
    }
    setShowTyping(false);
  };

  const handleSendConfirm = () => {
    setState("message-sent");
  };

  const handleSendCancel = () => {
    setState("macbook-home");
    setTimeout(() => {
      setState("regret-dialog");
    }, 2000);
  };

  const handleFriendReply = () => {
    setShowNotification(false);
    setState("friend-messages");
  };

  const handleFriendIgnore = () => {
    setShowNotification(false);
    setState("spam-notifications");
  };

  const handleCheckJamieYes = () => {
    setState("back-to-jamie");
  };

  const handleCheckJamieNo = () => {
    setState("friend-messages-end");
  };

  const handleSpamNotificationsEnd = () => {
    setState("spam-notifications-end");
  };

  const handleBackToJamie = () => {
    // Reset message state and go back to typing screen
    setShowMessage(false);
    setShowDelivered(false);
    setShowSeen(false);
    setShowTyping(false);
    setWaitCount(0);
    setState("confirm-send");
  };

  const handleRegretYes = () => {
    setState("phone-call-dialog-regret");
  };

  const handleRegretNo = () => {
    setState("spam-from-regret");
  };

  const handleSpamFromRegretEnd = () => {
    setState("spam-from-regret-end");
  };

  const handleSpamFromRegretEndComplete = () => {
    setState("spam-from-regret-phone-call");
  };

  const handleRegretPhoneCallComplete = () => {
    setState("spam-from-regret-call-dialog");
  };

  const handleRegretCallDialogYes = () => {
    setState("spam-from-regret-answer-reason");
  };

  const handleRegretCallDialogNo = () => {
    setState("spam-from-regret-no-answer-anxiety");
  };

  const handleRegretAnswerReasonContinue = () => {
    setState("spam-from-regret-answer-desktop");
  };

  const handleRegretNoAnswerAnxietyContinue = () => {
    setState("spam-from-regret-no-answer-desktop");
  };

  const handleAnxietyWantToSend = () => {
    setShowMessage(false);
    setShowDelivered(false);
    setShowSeen(false);
    setShowTyping(false);
    setWaitCount(0);
    setState("confirm-send");
  };

  const handleAnxietyNo = () => {
    setState("ignore-messages-1");
  };

  const handleIgnoreMessagesEnd = () => {
    if (state === "ignore-messages-1") {
      setState("ignore-messages-2");
    } else if (state === "ignore-messages-2") {
      setState("ignore-final-dialog");
    }
  };

  const handleIgnoreFinalSend = () => {
    setState("confirm-send");
  };

  const handleIgnoreFinalNotSend = () => {
    setState("not-sent-final-reflection");
  };

  const handleCheckJamieStory = () => {
    setState("jamie-story");
  };

  const handleJamieStoryCheckBack = () => {
    // Make sure the message is shown
    setShowMessage(true);
    setShowDelivered(true);
    setShowSeen(true);
    setState("jamie-check-back");
    // Show message screen for 5 seconds then show dialog
    setTimeout(() => {
      setState("jamie-check-back-dialog");
    }, 5000);
  };

  const handleJamieStoryClosePhone = () => {
    setState("instagram-close-phone-reflection");
  };

  const handleJamieCheckBackContinue = () => {
    setState("ending-sequence");
  };

  const handleWait = () => {
    const newCount = waitCount + 1;
    setWaitCount(newCount);
    
    if (newCount >= 3) {
      stopTypingLoop();
      setState("waiting-final");
    } else {
      setState("waiting-continues");
    }
  };

  const handleDistract = () => {
    stopTypingLoop();
    setState("social-media");
  };

  const handleCheckStory = () => {
    setState("story-views");
  };

  const handleCloseStory = () => {
    setState("final-question");
  };

  const handleStoryViewsAnswerYes = () => {
    setState("story-views-answer-reason");
  };

  const handleStoryViewsAnswerNo = () => {
    setState("story-views-no-answer-anxiety");
  };

  const handleStoryViewsAnswerReasonContinue = () => {
    setState("story-views-answer-desktop");
  };

  const handleStoryViewsNoAnswerAnxietyContinue = () => {
    setState("story-views-no-answer-desktop");
  };

  const handleStoryViewsContinueInstagram = () => {
    setState("story-views-continue-instagram");
  };

  const handleFinalQuestionAnswer = () => {
    setState("no-reply-morning");
    setTimeout(() => {
      setState("what-to-do-dialog");
    }, 5000);
  };

  const handleCheckAgain = () => {
    setState("check-again-result");
  };

  const handleLeaveIt = () => {
    setState("ending-sequence");
  };

  const waitingPrompts = [
    {
      title: "The typing bubble appeared again...",
      description: "Do you want to keep waiting or distract yourself?",
    },
    {
      title: "Still typing... then it stops...",
      description: "Are you going to keep staring at the screen?",
    },
    {
      title: "The bubble is back. Your heart races.",
      description: "How much longer can you wait?",
    },
  ];

  return (
    <div className="w-full h-screen overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        {state === "intro" && (
          <motion.div
            key="intro-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <IntroScreen onStart={() => setState("initial")} />
          </motion.div>
        )}

        {(state === "confirm-send" ||
          state === "message-sent" ||
          state === "delivered" ||
          state === "seen" ||
          state === "typing" ||
          state === "waiting-dialog" ||
          state === "waiting-continues" ||
          state === "back-to-jamie") && (
          <motion.div
            key="message-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <TextMessageScreen
              showMessage={showMessage}
              showDelivered={showDelivered}
              showSeen={showSeen}
              showTyping={showTyping}
            />
          </motion.div>
        )}

        {(state === "macbook-home" || state === "regret-dialog") && (
          <motion.div
            key="macbook-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <MacbookHomescreen glitch={false} showNotifications={state === "regret-dialog" ? false : true} />
          </motion.div>
        )}

        {(state === "macbook-glitch" || state === "notification-show" || state === "friend-reply-dialog") && (
          <motion.div
            key="macbook-glitch-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <MacbookHomescreen glitch={state === "macbook-glitch"} />
            <NotificationPopup visible={showNotification} />
          </motion.div>
        )}

        {state === "spam-notifications" && (
          <motion.div
            key="spam-notifications-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <SpamNotificationsScreen onEnd={handleSpamNotificationsEnd} />
          </motion.div>
        )}

        {state === "spam-notifications-end" && (
          <motion.div
            key="spam-notifications-end-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <SpamNotificationsScreen onEnd={handleSpamNotificationsEnd} />
          </motion.div>
        )}

        {state === "spam-from-regret" && (
          <motion.div
            key="spam-from-regret-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <SpamNotificationsScreen onEnd={handleSpamFromRegretEnd} showPhoneCall={false} />
          </motion.div>
        )}

        {state === "spam-from-regret-end" && (
          <motion.div
            key="spam-from-regret-end-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <EmptySpamScreen onEnd={handleSpamFromRegretEndComplete} />
          </motion.div>
        )}

        {state === "spam-from-regret-phone-call" && (
          <motion.div
            key="spam-from-regret-phone-call-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <MacbookHomescreen glitch={false} />
            <CenteredPhoneCallNotification onComplete={handleRegretPhoneCallComplete} />
          </motion.div>
        )}

        {(state === "spam-from-regret-answer-desktop" || state === "spam-from-regret-no-answer-desktop") && (
          <motion.div
            key="spam-from-regret-desktop-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <MacbookHomescreen glitch={false} />
          </motion.div>
        )}

        {(state === "story-views-answer-desktop" || state === "story-views-no-answer-desktop") && (
          <motion.div
            key="story-views-desktop-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <MacbookHomescreen glitch={false} />
          </motion.div>
        )}

        {(state === "friend-messages" || state === "friend-messages-end") && (
          <motion.div
            key="friend-messages-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <FriendMessageScreen />
          </motion.div>
        )}

        {state === "social-media" && (
          <motion.div
            key="social-screen"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
          >
            <SocialMediaScreen 
              onCheckStory={handleCheckStory} 
              onBackToJamie={handleBackToJamie}
              onCheckJamieStory={handleCheckJamieStory}
            />
          </motion.div>
        )}

        {state === "story-views" && (
          <StoryViewsScreen
            onClose={handleCloseStory}
            onPhoneCallComplete={() => setState("story-views-answer-dialog")}
          />
        )}

        {state === "story-views-continue-instagram" && (
          <StoryViewsScreen
            onClose={handleCloseStory}
            onPhoneCallComplete={() => setState("story-views-answer-dialog")}
          />
        )}

        {(state === "ignore-messages-1" || state === "ignore-messages-2") && (
          <motion.div
            key="ignore-messages-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <IgnoreMessagesScreen 
              ignoreCount={state === "ignore-messages-1" ? 1 : 2}
              onEnd={handleIgnoreMessagesEnd}
            />
          </motion.div>
        )}

        {state === "jamie-story" && (
          <JamieStoryScreen 
            onCheckBackJamie={handleJamieStoryCheckBack}
            onClosePhone={handleJamieStoryClosePhone}
          />
        )}

        {state === "jamie-check-back" && (
          <motion.div
            key="jamie-check-back-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <TextMessageScreen
              showMessage={showMessage}
              showDelivered={showDelivered}
              showSeen={showSeen}
              showTyping={false}
            />
          </motion.div>
        )}

        {state === "not-sent-final-reflection" && (
          <motion.div
            key="not-sent-reflection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center h-screen bg-black px-8 text-center"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-8"
            >
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-white text-2xl"
              >
                You didn't get a reply.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3 }}
                className="text-white text-2xl"
              >
                But you stayed.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 5 }}
                className="text-white text-2xl"
              >
                And you're still here.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 7 }}
                className="text-white text-2xl"
              >
                This is the digital anxiety keeping you on a loop.
              </motion.p>
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 9 }}
                onClick={() => window.location.reload()}
                className="bg-white text-black px-8 py-3 rounded-full mt-8 hover:bg-gray-200"
              >
                Start over
              </motion.button>
            </motion.div>
          </motion.div>
        )}

        {state === "instagram-close-phone-reflection" && (
          <motion.div
            key="instagram-close-reflection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center h-screen bg-black px-8 text-center"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-8"
            >
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-white text-2xl"
              >
                You didn't get a reply.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3 }}
                className="text-white text-2xl"
              >
                But you stayed.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 5 }}
                className="text-white text-2xl"
              >
                And you're still here.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 7 }}
                className="text-white text-2xl"
              >
                This is the digital anxiety keeping you on a loop.
              </motion.p>
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 9 }}
                onClick={() => window.location.reload()}
                className="bg-white text-black px-8 py-3 rounded-full mt-8 hover:bg-gray-200"
              >
                Start over
              </motion.button>
            </motion.div>
          </motion.div>
        )}

        {(state === "no-reply-morning" || state === "check-again-result") && (
          <motion.div
            key="no-reply-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, filter: state === "no-reply-morning" ? "brightness(1.5)" : "brightness(1)" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
          >
            <TextMessageScreen
              showMessage={showMessage}
              showDelivered={showDelivered}
              showSeen={showSeen}
              showTyping={false}
            />
          </motion.div>
        )}

        {state === "ending-sequence" && (
          <motion.div
            key="ending"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center h-screen bg-black px-8 text-center"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-8"
            >
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-white text-2xl"
              >
                You didn't get a reply.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3 }}
                className="text-white text-2xl"
              >
                But you stayed.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 5 }}
                className="text-white text-2xl"
              >
                And you're still here.
              </motion.p>
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 7 }}
                onClick={() => window.location.reload()}
                className="bg-white text-black px-8 py-3 rounded-full mt-8 hover:bg-gray-200"
              >
                Start over
              </motion.button>
            </motion.div>
          </motion.div>
        )}

        {state === "regret-ending-sequence" && (
          <motion.div
            key="regret-ending"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center h-screen bg-black px-8 text-center"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-8"
            >
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-white text-2xl"
              >
                Jamie called.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3 }}
                className="text-white text-2xl"
              >
                But you couldn't escape your own thoughts.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 5 }}
                className="text-white text-2xl"
              >
                Even when they reached out, you stayed trapped.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 7 }}
                className="text-white text-2xl"
              >
                This is the digital anxiety keeping you on a loop.
              </motion.p>
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 9 }}
                onClick={() => window.location.reload()}
                className="bg-white text-black px-8 py-3 rounded-full mt-8 hover:bg-gray-200"
              >
                Start over
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Send Confirmation Dialog */}
      <AlertDialog open={state === "confirm-send"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              Do you want to send this message?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400">
              Once sent, there's no taking it back. The message "can we talk" will be
              delivered to Jamie.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={handleSendCancel}
              className="bg-zinc-800 text-white hover:bg-zinc-700 border-zinc-700"
            >
              No
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleSendConfirm}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Yes
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Friend Reply Dialog */}
      <AlertDialog open={state === "friend-reply-dialog"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              Do you want to reply to your friend?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400">
              Or do you want to ignore the question and not answer?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={handleFriendIgnore}
              className="bg-zinc-800 text-white hover:bg-zinc-700 border-zinc-700"
            >
              Ignore
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleFriendReply}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Reply
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Friend Messages End Dialog */}
      <AlertDialog open={state === "friend-messages-end"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              Would talking about it make you overthink more or be anxious?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400 text-center mt-4">
              Venting can feel good, but sometimes it spirals into more worry.
              <br />
              <br />
              This is digital anxiety.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction
              onClick={() => window.location.reload()}
              className="bg-zinc-800 text-white hover:bg-zinc-700"
            >
              Start over
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Check Jamie Dialog */}
      <AlertDialog open={state === "check-jamie-dialog"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              Do you want to check back on Jamie?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={handleCheckJamieNo}
              className="bg-zinc-800 text-white hover:bg-zinc-700 border-zinc-700"
            >
              No
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleCheckJamieYes}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Yes
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Spam Notifications End Dialog */}
      <AlertDialog open={state === "spam-notifications-end"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              Did the constant notifications make you feel pressured?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400 text-center mt-4">
              The weight of expectations. The fear of judgment. The need to respond.
              <br />
              <br />
              This is digital anxiety.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction
              onClick={() => window.location.reload()}
              className="bg-zinc-800 text-white hover:bg-zinc-700"
            >
              Start over
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Spam From Regret Call Dialog */}
      <AlertDialog open={state === "spam-from-regret-call-dialog"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              Do you want to answer?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={handleRegretCallDialogNo}
              className="bg-zinc-800 text-white hover:bg-zinc-700 border-zinc-700"
            >
              No
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleRegretCallDialogYes}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Yes
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Spam From Regret Answer Reason Dialog */}
      <AlertDialog open={state === "spam-from-regret-answer-reason"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              Did you answer because you wanted to hear from him or only because he called?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction
              onClick={handleRegretAnswerReasonContinue}
              className="bg-zinc-800 text-white hover:bg-zinc-700"
            >
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Spam From Regret No Answer Anxiety Dialog */}
      <AlertDialog open={state === "spam-from-regret-no-answer-anxiety"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              Did his call cause you anxiety that you did not want to pick up?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction
              onClick={handleRegretNoAnswerAnxietyContinue}
              className="bg-zinc-800 text-white hover:bg-zinc-700"
            >
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Regret Dialog */}
      <AlertDialog open={state === "regret-dialog"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              Do you regret not sending it?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={handleRegretNo}
              className="bg-zinc-800 text-white hover:bg-zinc-700 border-zinc-700"
            >
              No
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleRegretYes}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Yes
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Phone Call No Regret Dialog */}
      <AlertDialog open={state === "phone-call-no-regret"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              You didn't regret not sending the message.
            </AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400 text-center mt-4">
              The message was important, but you chose not to send it.
              <br />
              <br />
              This is digital anxiety.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction
              onClick={() => window.location.reload()}
              className="bg-zinc-800 text-white hover:bg-zinc-700"
            >
              Start over
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Phone Call Dialog Regret */}
      <AlertDialog open={state === "phone-call-dialog-regret"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              Do you want to call Jamie?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400">
              Or do you want to keep ignoring and face more notifications?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => setState("spam-from-regret")}
              className="bg-zinc-800 text-white hover:bg-zinc-700 border-zinc-700"
            >
              Ignore
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                setShowNotification(false);
                setState("friend-messages");
              }}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Call
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* What's on Mind Final */}
      <AlertDialog open={state === "whats-on-mind-final"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              What's on your mind?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400 text-center mt-4">
              The message was important, but you chose not to send it.
              <br />
              <br />
              This is digital anxiety.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction
              onClick={() => window.location.reload()}
              className="bg-zinc-800 text-white hover:bg-zinc-700"
            >
              Start over
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* What's on Mind Regret */}
      <AlertDialog open={state === "whats-on-mind-regret"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              What's going on on your mind? Why haven't you asked to talk?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction
              onClick={() => setState("regret-ending-sequence")}
              className="bg-zinc-800 text-white hover:bg-zinc-700"
            >
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Anxiety Check Dialog */}
      <AlertDialog open={state === "anxiety-check-dialog"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              Do you really want to send it or are you doing it out of anxiety?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={handleAnxietyNo}
              className="bg-zinc-800 text-white hover:bg-zinc-700 border-zinc-700"
            >
              No
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleAnxietyWantToSend}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              I want to send it
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* No Send End Dialog */}
      <AlertDialog open={state === "no-send-end"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              This is digital anxiety.
            </AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400 text-center mt-4">
              The second-guessing. The overthinking. The fear of reaching out.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction
              onClick={() => window.location.reload()}
              className="bg-zinc-800 text-white hover:bg-zinc-700"
            >
              Start over
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Waiting/Distraction Dialog */}
      <AlertDialog open={state === "waiting-dialog"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              {waitCount === 0 
                ? waitingPrompts[0].title
                : waitCount === 1
                ? waitingPrompts[1].title
                : waitingPrompts[2].title}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400">
              {waitCount === 0 
                ? waitingPrompts[0].description
                : waitCount === 1
                ? waitingPrompts[1].description
                : waitingPrompts[2].description}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={handleWait}
              className="bg-zinc-800 text-white hover:bg-zinc-700 border-zinc-700"
            >
              Keep waiting
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDistract}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Distract myself
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Waiting Final Dialog */}
      <AlertDialog open={state === "waiting-final"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              You can't stop checking, can you?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400 text-center mt-4">
              Every time the bubble appears, your heart races.
              <br />
              Every time it disappears, you feel the drop.
              <br />
              <br />
              You're trapped in the loop.
              <br />
              <br />
              This is digital anxiety.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction
              onClick={() => window.location.reload()}
              className="bg-zinc-800 text-white hover:bg-zinc-700"
            >
              Start over
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Final Question Dialog */}
      <AlertDialog open={state === "final-question"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              The numbers keep going up but nothing changes
            </AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400 text-center mt-4">
              47 views. 52 views. 58 views.
              <br />
              But still no reply from Jamie.
              <br />
              <br />
              Everyone saw it. Except the one person you wanted to see it.
              <br />
              <br />
              You're refreshing for nothing.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction
              onClick={handleFinalQuestionAnswer}
              className="bg-zinc-800 text-white hover:bg-zinc-700"
            >
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* What to Do Dialog */}
      <AlertDialog open={state === "what-to-do-dialog"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader className="text-center">
            <AlertDialogTitle className="text-white text-center">
              What do you do with no answer?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogCancel
              onClick={handleCheckAgain}
              className="bg-zinc-800 text-white hover:bg-zinc-700 border-zinc-700"
            >
              Check again
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleLeaveIt}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Leave it
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Check Again Result */}
      <AlertDialog open={state === "check-again-result"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              You already checked.
            </AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400 text-center">
              Nothing has changed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction
              onClick={handleLeaveIt}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Ignore Final Dialog */}
      <AlertDialog open={state === "ignore-final-dialog"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              You've ignored it all yet you're still here
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={handleIgnoreFinalNotSend}
              className="bg-zinc-800 text-white hover:bg-zinc-700 border-zinc-700"
            >
              Don't send
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleIgnoreFinalSend}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Send the message
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Jamie Check Back Dialog */}
      <AlertDialog open={state === "jamie-check-back-dialog"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              Still no reply. How does that make you feel?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400 text-center mt-4">
              The hope. The disappointment. The waiting game continues.
              <br />
              <br />
              This is digital anxiety.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction
              onClick={handleJamieCheckBackContinue}
              className="bg-zinc-800 text-white hover:bg-zinc-700"
            >
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Push Through Dialog */}
      <AlertDialog open={state === "push-through-dialog"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              Do you want to push through and send it?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => setState("whats-on-mind-final")}
              className="bg-zinc-800 text-white hover:bg-zinc-700 border-zinc-700"
            >
              No
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleBackToJamie}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Yes
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Story Views Answer Dialog */}
      <AlertDialog open={state === "story-views-answer-dialog"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              Do you want to answer?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={handleStoryViewsAnswerNo}
              className="bg-zinc-800 text-white hover:bg-zinc-700 border-zinc-700"
            >
              No
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleStoryViewsAnswerYes}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Yes
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Story Views Answer Reason Dialog */}
      <AlertDialog open={state === "story-views-answer-reason"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              Did you answer because you wanted to hear from him or only because he called?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction
              onClick={handleStoryViewsAnswerReasonContinue}
              className="bg-zinc-800 text-white hover:bg-zinc-700"
            >
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Story Views No Answer Anxiety Dialog */}
      <AlertDialog open={state === "story-views-no-answer-anxiety"}>
        <AlertDialogContent className="bg-zinc-900 border-zinc-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white text-center">
              Did his call cause you anxiety that you did not want to pick up?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction
              onClick={handleStoryViewsNoAnswerAnxietyContinue}
              className="bg-zinc-800 text-white hover:bg-zinc-700"
            >
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Random Anxiety Popups */}
      <RandomAnxietyPopup visible={showAnxietyPopup} />
    </div>
  );
}