// export default FinalScreen;
import { useEffect } from "react";
import { motion } from "framer-motion";
import { RefreshCw, Heart, Music, Camera, Coffee } from "lucide-react";
import confetti from "canvas-confetti";

const FinalScreen = ({ onReplay }) => {
  useEffect(() => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-1 flex items-center justify-center p-6 md:p-10 relative overflow-hidden">

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/40 backdrop-blur-3xl rounded-[4rem] p-12 md:p-20 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] text-center max-w-4xl w-full border border-white/60 relative overflow-hidden"
      >
        {/* Animated Background Rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-rose-200/30 rounded-full animate-slow-spin"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-rose-100/20 rounded-full animate-slow-spin" style={{ animationDirection: 'reverse' }}></div>

        <div className="relative z-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 12, delay: 0.2 }}
            className="w-32 h-32 bg-rose-500 rounded-full mx-auto flex items-center justify-center mb-10 shadow-2xl shadow-rose-200"
          >
            <Heart className="w-16 h-16 text-white fill-white animate-pulse" />
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold text-slate-800 mb-8 font-['Playfair_Display']">
            Yayyy! I Love You! ❤️
          </h1>

          <p className="text-2xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            You just made my day 1000x better! Ab jaldi se ready ho jao, we're going out for a treat! 🍦🍕
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 mb-16">
            <div className="flex items-center gap-2 px-6 py-3 bg-white/50 rounded-full text-rose-500 font-bold border border-rose-100 italic">
              <Music className="w-5 h-5" /> Favorite Song Next?
            </div>
            <div className="flex items-center gap-2 px-6 py-3 bg-white/50 rounded-full text-rose-500 font-bold border border-rose-100 italic">
              <Camera className="w-5 h-5" /> Lots of Selfies!
            </div>
            <div className="flex items-center gap-2 px-6 py-3 bg-white/50 rounded-full text-rose-500 font-bold border border-rose-100 italic" style={{ animationDelay: '0.4s' }}>
              <Coffee className="w-5 h-5" /> Coffee Date?
            </div>
          </div>

          <button
            onClick={onReplay}
            className="inline-flex items-center gap-3 px-10 py-5 bg-slate-800 text-white rounded-2xl text-xl font-bold shadow-xl hover:bg-slate-900 transition-all active:scale-95"
          >
            <RefreshCw className="w-6 h-6" />
            See Memories Again
          </button>
        </div>
      </motion.div>

      {/* Final background sparkles */}
      <div className="absolute top-20 left-20 w-4 h-4 bg-yellow-400 rounded-full animate-ping"></div>
      <div className="absolute top-40 right-40 w-3 h-3 bg-pink-400 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-20 left-1/2 w-4 h-4 bg-blue-400 rounded-full animate-ping" style={{ animationDelay: '1.5s' }}></div>
    </div>
  );
};

export default FinalScreen;
