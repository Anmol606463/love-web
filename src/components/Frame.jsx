import { motion } from "framer-motion";
import { ChevronRight, Heart } from "lucide-react";

const Frame = ({ image, text, onNext }) => {
  return (
    <div className="relative flex-1 flex items-center justify-center px-6 py-10 md:px-10 md:py-16 overflow-hidden">
      {/* soft decorative background */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-rose-200 rounded-full blur-[100px] opacity-30 animate-pulse-soft"></div>
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-purple-200 rounded-full blur-[100px] opacity-30 animate-pulse-soft" style={{ animationDelay: '3s' }}></div>

      {/* main layout */}
      <div className="relative max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

        {/* LEFT : IMAGE FRAME */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="relative group">
            {/* Soft Glow behind image */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-rose-200 to-purple-200 rounded-[3.5rem] blur-2xl opacity-50 group-hover:opacity-80 transition-opacity duration-500"></div>

            <div className="relative w-[320px] h-[400px] md:w-[420px] md:h-[540px] bg-white/80 backdrop-blur-2xl rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-5 flex items-center justify-center border border-white/40 ring-1 ring-black/5">
              <img
                src={image}
                alt="memory"
                className="w-full h-full object-cover rounded-[2.5rem] shadow-inner"
              />

              {/* Decorative corner element */}
              <div className="absolute -top-3 -right-3 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center border border-rose-50">
                <Heart className="w-6 h-6 text-rose-400 fill-rose-100" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT : TEXT CARD */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="bg-white/70 backdrop-blur-2xl rounded-[3rem] p-10 md:p-14 shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-white/50 relative overflow-hidden group"
        >
          {/* Subtle background pattern */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50 rounded-full -mr-16 -mt-16 opacity-50"></div>

          <div className="relative">
            <p className="text-3xl md:text-4xl font-semibold text-slate-700 leading-tight mb-10 whitespace-pre-line font-['Playfair_Display']">
              {text}
            </p>

            <button
              onClick={onNext}
              className="flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-2xl text-xl font-bold shadow-[0_10px_25px_-5px_rgba(244,63,94,0.4)] hover:shadow-[0_20px_35px_-10px_rgba(244,63,94,0.5)] hover:-translate-y-1 active:translate-y-0 transition-all duration-300"
            >
              Keep Reading
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Frame;
