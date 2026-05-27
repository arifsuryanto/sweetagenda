import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Sparkles } from "lucide-react";

interface FloatingStar {
  id: number;
  x: number;
  y: number;
  symbol: string;
  color: string;
  size: number;
}

export default function WishesSection() {
  const [wishes] = useState<string[]>([
    "I wish your days are always filled with peace. ✨",
    "I wish your dreams slowly become reality. 🌸",
    "I wish you always find reasons to smile. 😊",
    "And most importantly, I wish you know how loved you truly are. ❤️"
  ]);

  const [floatingStars, setFloatingStars] = useState<FloatingStar[]>([]);
  const [burstCount, setBurstCount] = useState(0);

  // Trigger floating heart/star bloom on tapping "Send Love"
  const triggerLoveBurst = () => {
    const symbols = ["❤️", "✨", "🌸", "💖", "🌟", "💐", "🤍"];
    const colors = ["text-rose-400", "text-amber-400", "text-pink-300", "text-yellow-200", "text-orange-300"];
    
    const newStars: FloatingStar[] = Array.from({ length: 18 }).map((_, i) => ({
      id: Date.now() + i,
      // Spread outwards from middle
      x: (Math.random() - 0.5) * 280, 
      y: (Math.random() - 0.5) * 150 - 50,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 1.5 + 1.0, // scale factor
    }));

    setFloatingStars((prev) => [...prev, ...newStars]);
    setBurstCount((prev) => prev + 1);

    // Clean up particles after they finish animating to save CPU cycles
    setTimeout(() => {
      setFloatingStars((prev) => prev.filter((star) => !newStars.includes(star)));
    }, 2000);
  };

  return (
    <div className="w-full relative px-1 py-4 flex flex-col items-center">
      {/* 1. Static Wishes list presented as elegant golden scroll paper */}
      <div 
        className="w-full max-w-sm rounded-2xl p-6 bg-stone-900 text-stone-100 border border-amber-300/30 shadow-2xl relative overflow-hidden"
        style={{
          boxShadow: "0 20px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)"
        }}
      >
        {/* Decorative ambient gold pattern mesh */}
        <div className="absolute inset-0 bg-radial-gradient from-amber-500/5 to-transparent pointer-events-none"></div>

        <div className="flex flex-col items-center text-center">
          <Heart className="h-7 w-7 text-amber-400 animate-pulse mb-3" />
          <h3 className="font-serif italic text-2xl text-amber-100 tracking-tight">
            My Wishes For You
          </h3>
          <p className="font-mono text-[9px] uppercase tracking-wider text-amber-300 mt-1">
            Sent with infinite devotion
          </p>
          <div className="w-12 h-[1px] bg-amber-400/40 my-4"></div>
        </div>

        {/* Wishes Cards */}
        <div className="space-y-4">
          {wishes.map((wish, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 + 0.2 }}
              className="flex items-start gap-3 bg-stone-950/40 border border-amber-500/10 p-3 rounded-xl hover:border-amber-300/30 transition-all duration-300"
            >
              <div className="h-5 w-5 shrink-0 rounded-full bg-amber-500/10 border border-amber-300/30 flex items-center justify-center text-xs text-amber-300 font-serif font-semibold italic">
                {idx + 1}
              </div>
              <p className="font-sans text-xs sm:text-sm text-stone-200 leading-relaxed font-light text-left">
                {wish}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Action button - SEND LOVE with float emitter */}
        <div className="relative mt-8 flex flex-col items-center">
          <button
            onClick={triggerLoveBurst}
            className="group relative flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-amber-200 text-stone-950 font-sans text-xs tracking-widest uppercase py-3.5 px-8 rounded-full shadow-lg font-medium transition-transform duration-300 hover:scale-105 active:scale-95 z-30 outline-none"
          >
            <Heart className="h-4 w-4 text-stone-950 fill-stone-950" />
            <span>Send Love</span>
            <Sparkles className="h-3.5 w-3.5 text-amber-700 animate-pulse" />
          </button>

          <span className="font-sans text-[9px] text-amber-300/90 mt-2 hover:underline cursor-pointer tracking-wider uppercase">
            {burstCount === 0 
              ? "Tap to send a shower of hearts to Arif" 
              : `You have sent ${burstCount} shower${burstCount > 1 ? "s" : ""} of love!`}
          </span>

          {/* Particle Burst Container */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-40 w-full h-w-full">
            <AnimatePresence>
              {floatingStars.map((star) => (
                <motion.div
                  key={star.id}
                  initial={{ opacity: 1, x: 0, y: 0, scale: 0.5 }}
                  animate={{ 
                    opacity: [1, 0.9, 0], 
                    x: star.x, 
                    y: star.y, 
                    scale: star.size,
                    rotate: Math.random() * 360 
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.8, ease: "easeOut" }}
                  className={`absolute left-1/2 top-1/2 text-lg filter select-none pointer-events-none ${star.color}`}
                  style={{ textShadow: "0 2px 10px rgba(193,147,67,0.3)" }}
                >
                  {star.symbol}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
