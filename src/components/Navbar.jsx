import { Heart } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="w-full px-8 md:px-12 py-6 flex items-center justify-between bg-white/30 backdrop-blur-xl border-b border-white/40 sticky top-0 z-50">
      <div className="flex items-center gap-3 group cursor-pointer">
        <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center group-hover:bg-rose-500 transition-colors duration-300">
          <Heart className="w-6 h-6 text-rose-500 group-hover:text-white fill-current transition-colors duration-300" />
        </div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight font-['Playfair_Display']">
          For Mela Bchha
        </h1>
      </div>

      <div className="hidden md:block">
        <p className="px-6 py-2 bg-rose-50/50 text-rose-500 rounded-full text-sm font-bold border border-rose-100 tracking-wide uppercase">
          Forever & Always ✨
        </p>
      </div>
    </nav>
  );
};

export default Navbar;
