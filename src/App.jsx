import { useState } from "react";
import { story } from "./data/story";
import { motion, AnimatePresence } from "framer-motion";
import Frame from "./components/Frame";
import Navbar from "./components/Navbar";
import FloatingElements from "./components/FloatingElements";
import Question from "./components/Question";
import FinalScreen from "./components/FinalScreen";

function App() {
  const [current, setCurrent] = useState(0);
  const [showQuestion, setShowQuestion] = useState(false);
  const [showFinal, setShowFinal] = useState(false);

  const replay = () => {
    setCurrent(0);
    setShowQuestion(false);
    setShowFinal(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fff5f5] relative overflow-hidden selection:bg-rose-200 selection:text-rose-900">
      {/* Dynamic Animated Background Mesh */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-200/50 rounded-full blur-[120px] animate-pulse-soft"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-200/50 rounded-full blur-[120px] animate-pulse-soft" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-purple-100/30 rounded-full blur-[150px] animate-pulse-soft" style={{ animationDelay: '4s' }}></div>
      </div>

      <FloatingElements />

      <Navbar />

      <main className="flex-1 flex flex-col relative z-10">
        <AnimatePresence mode="wait">
          {!showQuestion && !showFinal && (
            <motion.div
              key={`story-${current}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex-1 flex flex-col"
            >
              <Frame
                image={story[current].image}
                text={story[current].text}
                onNext={() => {
                  if (current === story.length - 1) {
                    setShowQuestion(true);
                  } else {
                    setCurrent((p) => p + 1);
                  }
                }}
              />
            </motion.div>
          )}

          {showQuestion && !showFinal && (
            <motion.div
              key="question-screen"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="flex-1 flex flex-col"
            >
              <Question onYes={() => setShowFinal(true)} />
            </motion.div>
          )}

          {showFinal && (
            <motion.div
              key="final-screen"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="flex-1 flex flex-col"
            >
              <FinalScreen onReplay={replay} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Decorative Border */}
      <div className="fixed inset-4 border border-rose-100/50 rounded-[2.5rem] pointer-events-none z-50"></div>
    </div>
  );
}

export default App;
