import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Sparkles, Send, CheckCircle2 } from "lucide-react";

interface FloatingStar {
  id: number;
  x: number;
  y: number;
  symbol: string;
  color: string;
  size: number;
}

export default function WishesSection() {
  const [wishes, setWishes] = useState<string[]>([
    "I wish your days are always filled with peace. ✨",
    "I wish your dreams slowly become reality. 🌸",
    "I wish you always find reasons to smile. 😊",
    "And most importantly, I wish you know how loved you truly are. ❤️"
  ]);

  const [response, setResponse] = useState("");
  const [responseList, setResponseList] = useState<{ id: string; text: string; date: string }[]>([]);
  const [sentSuccess, setSentSuccess] = useState(false);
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

  const handleSendResponse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!response.trim()) return;

    const newResponse = {
      id: Date.now().toString(),
      text: response,
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setResponseList([newResponse, ...responseList]);
    setResponse("");
    setSentSuccess(true);
    triggerLoveBurst();

    setTimeout(() => {
      setSentSuccess(false);
    }, 4000);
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
          <p className="font-mono text-[9px] uppercase tracking-wider text-amber-400/80 mt-1">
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

          <span className="font-sans text-[9px] text-amber-400/60 mt-2 hover:underline cursor-pointer tracking-wider uppercase">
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

      {/* 2. Cozy Love Response Board (Interactive replies) */}
      <div className="w-full max-w-sm mt-8 border border-amber-200/40 bg-white/75 backdrop-blur-md rounded-2xl p-6 shadow-xl relative">
        <div className="absolute inset-x-0 -top-px h-[1px] bg-gradient-to-r from-transparent via-amber-300 to-transparent"></div>
        
        <h4 className="font-serif text-center text-stone-800 font-medium text-lg italic mb-2">
          Reply to Arif
        </h4>
        <p className="font-sans text-[10px] text-center text-stone-400 uppercase tracking-widest mb-4">
          Leave a message on this screen
        </p>

        <form onSubmit={handleSendResponse} className="flex flex-col gap-3">
          <textarea
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            placeholder="Type your response or send a kiss back..."
            className="w-full h-20 bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs sm:text-sm font-sans focus:outline-none focus:border-amber-400 focus:bg-amber-50/10 placeholder-stone-400 text-stone-800 transition-all resize-none"
            maxLength={140}
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-1.5 bg-stone-900 hover:bg-stone-800 text-stone-100 font-semibold uppercase tracking-wider text-[11px] py-2.5 px-4 rounded-xl transition-all shadow-md hover:shadow-lg focus:ring-1 focus:ring-amber-200 overflow-hidden"
          >
            <span>Send Message</span>
            <Send className="h-3 w-3 text-amber-300" />
          </button>
        </form>

        <AnimatePresence>
          {sentSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-3 flex items-center gap-1.5 justify-center rounded-lg bg-teal-50 border border-teal-200 text-teal-700 py-1.5 px-3 text-[11px]"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-teal-500 shrink-0" />
              <span>Message saved and sent! Sending cozy hearts now.</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Display response notes */}
        {responseList.length > 0 && (
          <div className="mt-6 pt-5 border-t border-stone-100 space-y-3 max-h-48 overflow-y-auto pr-1">
            <span className="text-[9px] uppercase font-sans tracking-widest text-stone-400 block font-semibold mb-2">
              Conversations ({responseList.length})
            </span>
            <AnimatePresence>
              {responseList.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-amber-50/40 border border-amber-200/20 p-2.5 rounded-xl shadow-xs relative overflow-hidden"
                >
                  <p className="font-sans text-xs text-stone-700 font-light pr-6 break-words leading-relaxed text-left">
                    {item.text}
                  </p>
                  <div className="flex justify-between items-center mt-1.5 text-[9px] font-mono text-amber-800/60">
                    <span className="font-medium">Adinda Putri</span>
                    <span>{item.date}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
