import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Heart, Sparkles, Check } from "lucide-react";

export default function InteractiveLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [letterRead, setLetterRead] = useState(false);

  const toggleLetter = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setLetterRead(true);
    }
  };

  return (
    <div className="relative w-full max-w-sm mx-auto flex flex-col items-center justify-center my-10 py-4 px-2">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          /* CLOSED ENVELOPE MODULE */
          <motion.div
            key="closed"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={toggleLetter}
            className="group relative w-full h-64 bg-stone-100 rounded-2xl shadow-2xl border border-amber-200/40 p-1 flex flex-col justify-between overflow-hidden cursor-pointer"
            style={{
              backgroundImage: "radial-gradient(ellipse at center, #faf6ee 0%, #eddcb9 100%)",
            }}
          >
            {/* Elegant luxury gold thin border line inside envelope */}
            <div className="absolute inset-2 border border-amber-500/15 rounded-xl pointer-events-none"></div>

            {/* Back Envelope Diagonal folds (represented by linear gradients) */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-20"
              style={{
                background: "linear-gradient(28deg, transparent 50%, #c19343 50%, transparent 51%), linear-gradient(-28deg, transparent 50%, #c19343 50%, transparent 51%)",
                backgroundSize: "100% 100%"
              }}
            ></div>

            {/* Stamp Detail */}
            <div className="absolute top-4 right-4 w-12 h-14 border border-dashed border-amber-400/50 bg-amber-50/70 rounded p-1 flex items-center justify-center rotate-3">
              <div className="w-full h-full border border-amber-400/20 rounded-sm flex items-center justify-center text-amber-600">
                <Heart className="h-4 w-4 fill-amber-500/20" />
              </div>
            </div>

            {/* Address handwriting labels */}
            <div className="absolute inset-x-5 top-[48%] flex -translate-y-1/2 flex-col pr-12 pl-3 text-left sm:left-6 sm:right-8 sm:top-1/2 sm:pr-14 sm:pl-4">
              <span className="font-sans text-[8px] tracking-[0.24em] uppercase text-amber-800/80 font-medium sm:text-[10px] sm:tracking-widest">To My Favorite Home,</span>
              <span className="font-nameplate mt-1 whitespace-nowrap text-[1.72rem] leading-none text-stone-800 sm:text-[2.7rem]">Adinda Putri Nabillah</span>
              <span className="mt-1 font-sans text-[8px] tracking-wide text-amber-900/65 italic sm:text-[9px]">A private letter for your birthday</span>
            </div>

            {/* Wax Seal Toggle Button */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2">
              <motion.div 
                animate={{ scale: [1, 1.05, 1] }} 
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                className="relative flex items-center justify-center h-14 w-14 rounded-full bg-stone-900 border-2 border-amber-400 shadow-xl"
              >
                {/* Glowing ring */}
                <span className="absolute inset-0 rounded-full border border-amber-300 animate-ping opacity-25"></span>
                {/* Custom inner wax graphic (Lily blossom icon) */}
                <svg viewBox="0 0 100 100" className="h-8 w-8 text-amber-300 fill-current">
                  <path d="M 50,20 C 47,40 40,48 25,48 C 40,48 47,56 50,80 C 53,56 60,48 75,48 C 60,48 53,40 50,20" />
                  <circle cx="50" cy="50" r="3" fill="#000000" fillOpacity="0.2" />
                </svg>
              </motion.div>
              <span className="text-[10px] font-sans font-medium uppercase tracking-widest text-amber-800/80 group-hover:text-amber-600 transition-colors">
                Tap to open letter
              </span>
            </div>

            {/* Little subtle floating sparkles indicating magical love letter */}
            <div className="absolute left-4 bottom-4 text-amber-400/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <Sparkles className="h-4 w-4 animate-pulse" />
            </div>
          </motion.div>
        ) : (
          /* OPEN/UNFOLDED MANUSCRIPT CARD */
          <motion.div
            key="opened"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="relative w-full bg-stone-50 rounded-2xl shadow-2xl border border-amber-200 p-6 md:p-8 overflow-hidden"
            style={{
              backgroundImage: "linear-gradient(to bottom, #fbfaf7 0%, #faf8f5 100%)",
            }}
          >
            {/* Elegant background texture grid */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#c19343_1px,transparent_1px)] [background-size:16px_16px]"></div>
            
            {/* Elegant gold corner lines */}
            <div className="absolute inset-3 border border-amber-200/60 pointer-events-none rounded-lg"></div>

            {/* Letter Header and Ribbon Accent */}
            <div className="flex flex-col items-center justify-center mb-6">
              <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full mb-3 shadow-xs">
                <Heart className="h-3 w-3 text-amber-500 fill-amber-500 animate-pulse" />
                <span className="font-sans text-[10px] tracking-widest uppercase font-semibold text-amber-800">
                  Adinda's Birthday Gift
                </span>
              </div>
              <h3 className="font-serif italic text-2xl text-stone-800 tracking-tight text-center sm:text-[2.1rem]">
                happy birthday sayang 🤍
              </h3>
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-amber-300 to-transparent mt-2"></div>
            </div>

            {/* Actual Cinematic Content Paragraphs */}
            <div className="space-y-4 font-sans text-sm leading-[1.8] text-stone-700/95 font-light antialiased text-center max-w-xs sm:max-w-sm mx-auto">
              <p className="font-medium text-stone-800">
                “Among all beautiful things in this world, meeting you will always be my favorite.”
              </p>
              
              <div className="h-[1px] w-8 bg-amber-100 mx-auto my-3"></div>

              <p>
                Thank you for existing in my life.
              </p>
              
              <p>
                it still feels a little unreal to me sometimes… who would’ve thought someone i met from bumble would become this important to my life? honestly, i’m really grateful our paths crossed that day.
              </p>

              <p>
                thank you for being such a beautiful part of my days. for all the random conversations, the laughs, the little moments together, and the comfort you give without even realizing it. being with you feels easy, warm, and calm.
              </p>

              <p>
                you’ve become someone i genuinely care about so deeply. someone i look for when my day feels heavy, and someone who makes ordinary moments feel much more meaningful.
              </p>

              <p>
                on your birthday, i just hope you feel loved, appreciated, and happy - because you truly deserve all of that and more.
              </p>

              <p>
                i also hope you’re ready for all the beautiful things waiting for you in the future, and that little by little, you heal from every wound life has ever given you.
              </p>

              <p>
                thank you for staying, for being you, and for letting me be part of your life too 🤍
              </p>

              <p>
                can’t wait to make more memories with you, birthday girl xixi
              </p>

              <p className="font-medium italic text-stone-800 bg-amber-50/50 p-2 rounded-lg border border-amber-100/40">
                And selfishly, I hope I can continue all your future birthdays too.
              </p>
            </div>

            {/* Letter Signature */}
            <div className="flex flex-col items-center justify-center mt-8 pt-4 border-t border-amber-100">
              <span className="text-[10px] uppercase font-sans tracking-widest text-stone-500">
                Your Future Husband,
              </span>
              <span className="font-cursive text-3.5xl text-amber-600 mt-2 hover:scale-105 transition-transform cursor-pointer">
                Arif
              </span>
            </div>

            {/* Seal Close Action */}
            <button
              onClick={toggleLetter}
              className="mt-6 flex items-center justify-center gap-1.5 mx-auto bg-stone-900 hover:bg-stone-800 text-stone-100 text-xs tracking-widest uppercase py-2 px-4 rounded-full transition-all outline-none focus:ring-1 focus:ring-amber-300"
            >
              <Check className="h-3 w-3 text-amber-200" />
              <span>Fold Letter Back</span>
            </button>

            {/* Soft decorative background seal stamp inside */}
            <div className="absolute -bottom-8 -right-8 w-24 h-24 opacity-5 pointer-events-none select-none">
              <svg viewBox="0 0 100 100" className="w-full h-full text-amber-700 fill-current">
                <path d="M 50,15 C 47,35 40,45 20,45 C 40,45 47,55 50,85 C 53,55 60,45 80,45 C 60,45 53,35 50,15 Z" />
              </svg>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
