import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ThumbsUp, XCircle } from "lucide-react";

const Question = ({ onYes }) => {
  const [noClicks, setNoClicks] = useState(0);
  const [floating, setFloating] = useState(true);
  const [visible, setVisible] = useState(true);
  const [pos, setPos] = useState({ top: "0%", left: "0%" });
  const [yesSize, setYesSize] = useState(1);

  const handleNoClick = () => {
    const next = noClicks + 1;
    setNoClicks(next);

    // Growth capped for better layout
    if (yesSize < 2.5) {
      setYesSize(prev => prev + 0.15);
    }

    if (next >= 7) {
      setVisible(false);
      return;
    }

    // No ko temporarily hide karo with animation
    setFloating(false);

    // thodi der baad random jagah pop karo
    setTimeout(() => {
      // Random position within safe bounds
      const top = Math.random() * 40 - 20;
      const left = Math.random() * 60 - 30;

      setPos({
        top: `${top}%`,
        left: `${left}%`,
      });

      setFloating(true);
    }, 200);
  };

  const getNoButtonText = () => {
    const texts = [
      "No 😤",
      "Pakka? 🥺",
      "Sachi? 😿",
      "Mela bchha... 🍭",
      "Ek chocolate? 🍫",
      "Do chocolate? 🍫🍫",
      "Maaf kar do! 🙏",
    ];
    return texts[Math.min(noClicks, texts.length - 1)];
  };

  return (
    <div className="flex-1 flex items-center justify-center relative px-4 py-8 md:py-20 overflow-visible">

      {/* Question Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative bg-white/70 backdrop-blur-3xl rounded-[2.5rem] md:rounded-[3.5rem] p-8 md:p-16 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] text-center max-w-2xl w-full border border-white/60 overflow-visible"
      >
        {/* Floating background icon */}
        <div className="absolute -top-6 -right-6 md:-top-10 md:-right-10 w-16 h-16 md:w-24 md:h-24 bg-pink-100 rounded-full flex items-center justify-center animate-bounce shadow-lg border-4 border-white z-30">
          <Heart className="w-8 h-8 md:w-10 md:h-10 text-rose-400 fill-rose-200" />
        </div>

        <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-4 md:mb-6 font-['Playfair_Display']">
          Ab Maan Bhi Jao Na? 🥺
        </h2>

        <p className="text-slate-600 text-base md:text-lg mb-8 md:mb-12">
          I promise, I'll never do it again! (Pakka vala promise! 🤞)
        </p>

        {/* Button Area */}
        <div className="relative min-h-[14rem] md:h-48 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 pt-4">

          {/* YES BUTTON (always visible and grows) */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              scale: yesSize,
              transition: { type: "spring", stiffness: 300, damping: 20 }
            }}
            onClick={onYes}
            className="px-8 md:px-12 py-4 md:py-5 bg-gradient-to-r from-emerald-400 to-teal-500 text-white rounded-2xl text-xl md:text-2xl font-bold shadow-[0_15px_30px_-10px_rgba(16,185,129,0.5)] z-20 flex items-center gap-3"
          >
            <ThumbsUp className="w-5 h-5 md:w-6 md:h-6" />
            Yes, Maaf Kiya! ❤️
          </motion.button>

          {/* NO BUTTONS */}
          <AnimatePresence>
            {visible && (
              <motion.button
                key="no-button"
                initial={noClicks === 0 ? { opacity: 0, x: 20 } : { scale: 0 }}
                animate={floating ? {
                  opacity: 1,
                  scale: 1,
                  top: noClicks === 0 ? "auto" : pos.top,
                  left: noClicks === 0 ? "auto" : pos.left,
                } : { scale: 0 }}
                exit={{ scale: 0 }}
                onClick={handleNoClick}
                className={`
                  ${noClicks === 0 ? "relative" : "absolute"}
                  px-8 py-4 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-2xl text-lg md:text-xl font-bold shadow-lg z-10 whitespace-nowrap flex items-center gap-2
                `}
                style={{
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }}
              >
                <XCircle className="w-5 h-5" />
                {getNoButtonText()}
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Cute message after No disappears */}
        {noClicks >= 7 && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-lg md:text-xl text-rose-500 font-medium italic"
          >
            Ab to 'No' bhi thak gaya... Ab to 'Yes' hi bolna padega! 😌💖
          </motion.p>
        )}
      </motion.div>
    </div>
  );
};

export default Question;
