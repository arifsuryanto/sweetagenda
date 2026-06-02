import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, 
  Sparkles, 
  Calendar, 
  Clock, 
  MapPin, 
  ChevronRight, 
  Compass, 
  User,
  Instagram,
  ChevronLeft,
  Music,
} from "lucide-react";
import { SpeedInsights } from '@vercel/speed-insights/react';

import LilyParticles from "./components/LilyParticles";
import AudioPlayer from "./components/AudioPlayer";
import InteractiveLetter from "./components/InteractiveLetter";
import WishesSection from "./components/WishesSection";
import EnvelopeGate from "./components/EnvelopeGate";
import { LilyDivider, LilyBloom } from "./components/LilyDecorations";
import { DAILY_AGENDA, MEMORY_PHOTOS } from "./data";
import adinda9 from "./assets/adinda/adinda9.jpeg";

export default function App() {
  // Gate screen logic (Closed gift overlay)
  const [isOpened, setIsOpened] = useState(false);
  const [audioStart, setAudioStart] = useState(false);

  // Active portrait photo index
  const [activePhoto, setActivePhoto] = useState(0);

  // Countdown clock state
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [isBirthdayToday, setIsBirthdayToday] = useState(true);

  // Calculate countdown to May 28, 2026/2027
  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      // Target May 28, 2026 (or 2027 if already passed)
      let targetYear = now.getFullYear();
      let targetDate = new Date(`May 28, ${targetYear} 00:00:00`);
      
      // If today is May 28th, it's her actual birthday today!
      if (now.getMonth() === 4 && now.getDate() === 28) {
        setIsBirthdayToday(true);
        // Let's set a countdown to midnight or celebrate
        const endOfToday = new Date(`May 29, ${targetYear} 00:00:00`);
        const diff = endOfToday.getTime() - now.getTime();
        setTimeLeft({
          days: 0,
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60)
        });
        return;
      } else {
        setIsBirthdayToday(false);
      }

      if (now > targetDate) {
        targetYear += 1;
        targetDate = new Date(`May 28, ${targetYear} 00:00:00`);
      }

      const diff = targetDate.getTime() - now.getTime();
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60)
      });
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Handle opening gift event
  const handleOpenGift = () => {
    setIsOpened(true);
    // Triggers music play immediately inside child AudioPlayer
    setAudioStart(true);
  };

  const nextPhoto = () => {
    setActivePhoto((prev) => (prev + 1) % MEMORY_PHOTOS.length);
  };

  const prevPhoto = () => {
    setActivePhoto((prev) => (prev - 1 + MEMORY_PHOTOS.length) % MEMORY_PHOTOS.length);
  };

  return (
    <div id="app-root-container" className="relative min-h-screen bg-brand-cream/60 flex justify-center selection:bg-brand-champagne/40">
      
      {/* Drifting Lily Petals in background */}
      <LilyParticles />

      {/* Gifting Audio System */}
      <AudioPlayer autoStartTrigger={audioStart} />

      {/* CLOSED ENTRANCE GATE SCREEN */}
      <AnimatePresence>
        {!isOpened && (
          <EnvelopeGate onComplete={handleOpenGift} />
        )}
      </AnimatePresence>

      {/* CORE LUXURY BIRTHDAY WEBSITE CANVAS */}
      <main 
        id="lily-exclusive-shell" 
        className="w-full max-w-md bg-brand-ivory min-h-screen shadow-2xl relative border-x border-brand-champagne/45 flex flex-col justify-start overflow-hidden pb-16"
      >
        
        {/* UPPER HERO INTRODUCTION */}
        <section id="luxury-hero" className="hero-opening-background relative overflow-hidden pt-12 pb-16 px-6 text-center flex flex-col items-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.64),rgba(255,255,255,0.08)_54%,transparent_100%)] pointer-events-none"></div>
          {/* Accent Ribbon */}
          <div className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-cream/90 border border-brand-champagne/40 text-brand-gold-dark text-[10px] tracking-widest uppercase font-medium shadow-xs mb-6">
            <Heart className="h-3 w-3 text-brand-gold fill-brand-gold/20" />
            <span>Dear Love</span>
          </div>

          <p className="relative z-10 font-nameplate text-4xl text-brand-gold mb-1 leading-none sm:text-[2.9rem]">Adinda Putri Nabillah</p>
          <h2 className="relative z-10 font-serif italic text-xl text-stone-700 tracking-tight font-light">
            My Beautiful Lily Flower
          </h2>

          {/* Core Blooming Lily center animation */}
          <div className="relative z-10 my-8">
            <LilyBloom size={135} delay={0.5} />
          </div>

          <h3 className="relative z-10 font-sans text-[10px] uppercase font-bold tracking-[0.25em] text-stone-500">
          </h3>
          <p className="relative z-10 font-sans text-xs text-stone-600 font-light max-w-xs leading-relaxed mt-2 italic">
            "To a woman whose heart is filled with endless love and kindness."
          </p>

          <div className="relative z-10">
            <LilyDivider />
          </div>
        </section>

        {/* 1. OPENING MESSAGE SECTION */}
        <section id="opening-quote" className="py-12 px-6 text-center bg-brand-cream/30 relative overflow-hidden">
          <div className="absolute inset-0 floral-opening-pattern opacity-60 pointer-events-none"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.72),rgba(255,255,255,0.2)_55%,transparent_100%)] pointer-events-none"></div>
          <div className="absolute -left-10 top-8 pointer-events-none opacity-[0.1] blur-[0.2px] sm:-left-14 sm:top-6 sm:opacity-[0.14]">
            <LilyBloom size={110} delay={0.1} />
          </div>
          <div className="absolute -right-8 bottom-8 pointer-events-none opacity-[0.08] blur-[0.2px] sm:-right-12 sm:bottom-4 sm:opacity-[0.12]">
            <LilyBloom size={96} delay={0.35} />
          </div>
          <div className="absolute left-2 top-2 h-10 w-10 text-brand-gold/16 pointer-events-none sm:left-3 sm:top-3 sm:h-14 sm:w-14 sm:text-brand-gold/20">
            <svg viewBox="0 0 100 100" className="h-full w-full fill-none stroke-current">
              <path d="M 10,10 L 80,10" strokeWidth="2" strokeLinecap="round" />
              <path d="M 10,10 L 10,80" strokeWidth="2" strokeLinecap="round" />
              <path d="M 15,15 C 30,15 45,30 45,45 C 30,45 15,30 15,15 Z" fill="currentColor" fillOpacity="0.08" />
              <path d="M 10,10 Q 30,12 40,25 Q 25,40 12,30 Z" strokeWidth="1" />
              <path d="M 20,10 C 25,25 25,25 10,20" strokeWidth="1.5" />
              <circle cx="15" cy="15" r="2" fill="currentColor" />
            </svg>
          </div>
          <div className="absolute bottom-2 right-2 h-10 w-10 rotate-180 text-brand-gold/16 pointer-events-none sm:bottom-3 sm:right-3 sm:h-14 sm:w-14 sm:text-brand-gold/20">
            <svg viewBox="0 0 100 100" className="h-full w-full fill-none stroke-current">
              <path d="M 10,10 L 80,10" strokeWidth="2" strokeLinecap="round" />
              <path d="M 10,10 L 10,80" strokeWidth="2" strokeLinecap="round" />
              <path d="M 15,15 C 30,15 45,30 45,45 C 30,45 15,30 15,15 Z" fill="currentColor" fillOpacity="0.08" />
              <path d="M 10,10 Q 30,12 40,25 Q 25,40 12,30 Z" strokeWidth="1" />
              <path d="M 20,10 C 25,25 25,25 10,20" strokeWidth="1.5" />
              <circle cx="15" cy="15" r="2" fill="currentColor" />
            </svg>
          </div>
          
          <div className="relative z-10 max-w-xs mx-auto space-y-5">
            <p className="font-serif italic text-lg sm:text-xl text-stone-800 leading-relaxed font-normal">
              “Among all beautiful things in this world, meeting you will always be my favorite.”
            </p>
            <div className="w-8 h-[1px] bg-brand-gold/30 mx-auto my-3"></div>
            <p className="font-sans text-xs text-stone-600 font-light leading-relaxed">
              “If lilies symbolize purity and beauty, <br />
              then they remind me of you.”
            </p>
            
            {/* Fine line border accent */}
            <div className="w-3/4 h-[0.5px] bg-gradient-to-r from-transparent via-brand-champagne to-transparent mx-auto mt-6"></div>
          </div>
        </section>

        {/* 2. ABOUT HER SECTION */}
        <section id="about-her" className="py-16 px-6 relative bg-white/40 overflow-hidden">
          <div className="absolute inset-0 section-bg-about opacity-24 pointer-events-none"></div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(250,246,238,0.92),rgba(250,246,238,0.82))] pointer-events-none"></div>
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-brand-ivory/75 to-transparent pointer-events-none"></div>
          <div className="relative z-10">
            <h3 className="text-center font-serif text-3xl font-medium text-stone-950 tracking-tight italic">
              About Her
            </h3>
            <p className="text-center font-mono text-[9px] uppercase tracking-[0.2em] text-brand-gold-dark/90 mt-1">
              Glimpses of Adinda Putri
            </p>

          {/* Interactive Cinematic Polaroid Photo Stage */}
          <div className="relative mt-8 max-w-xs mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhoto}
                initial={{ opacity: 0, x: 20, rotate: -2 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                exit={{ opacity: 0, x: -20, rotate: 2 }}
                transition={{ duration: 0.4 }}
                className="bg-white p-4 pb-6 rounded-md shadow-xl border border-stone-100 flex flex-col relative"
              >
                {/* Vintage Polaroid Tape sticker */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[45%] w-24 h-5 bg-amber-50/70 border border-amber-200/20 shadow-xs rotate-1 pointer-events-none"></div>

                {/* Soft Image Box */}
                <div className="w-full aspect-[4/5] bg-stone-50 rounded overflow-hidden relative group">
                  <img 
                    src={MEMORY_PHOTOS[activePhoto].url} 
                    alt={MEMORY_PHOTOS[activePhoto].caption}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale-15 group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                  
                  {/* Photo Index Indicator */}
                  <span className="absolute bottom-2 left-2 text-[10px] font-mono text-white/90 bg-black/40 px-2 py-0.5 rounded-full uppercase tracking-widest">
                    Moment {activePhoto + 1}/{MEMORY_PHOTOS.length}
                  </span>
                </div>

                {/* Polaroid Caption */}
                <p className="font-sans text-[11px] text-stone-500 font-mono tracking-tighter text-center italic mt-3 underline decoration-amber-200/40">
                  {MEMORY_PHOTOS[activePhoto].date}
                </p>
                <p className="font-serif text-xs leading-relaxed text-stone-700 font-medium text-center mt-2.5 px-1 min-h-[52px] sm:min-h-[44px]">
                  {MEMORY_PHOTOS[activePhoto].caption}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Slider triggers */}
            <div className="mt-5 flex items-center justify-between px-6">
              <button
                onClick={prevPhoto}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-900 shadow hover:bg-stone-800 text-amber-200"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex gap-1">
                {MEMORY_PHOTOS.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 transition-all rounded-full ${
                      idx === activePhoto ? "w-4 bg-brand-gold" : "w-1.5 bg-brand-champagne/50"
                    }`}
                  ></span>
                ))}
              </div>
              <button
                onClick={nextPhoto}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-900 shadow hover:bg-stone-800 text-amber-200"
                aria-label="Next photo"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="text-center mt-8 max-w-xs mx-auto">
            <h4 className="font-nameplate text-[2.8rem] text-stone-900 leading-none sm:text-[3.2rem]">
              Adinda Putri Nabillah
            </h4>
            <p className="font-sans text-xs text-stone-700 leading-relaxed font-light mt-3">
              "The girl with the softest smile, <br />
              the warmest presence, <br />
              and the heart that unknowingly became my favorite home."
            </p>
          </div>
          </div>

          <div className="absolute right-2 bottom-2 text-stone-300 pointer-events-none select-none">
            <User className="h-16 w-16 opacity-5" />
          </div>
        </section>

        {/* 3. COUNTDOWN TIMING SECTION */}
        <section id="countdown-date" className="py-14 px-6 text-center bg-stone-950 text-white relative overflow-hidden">
          <div className="absolute inset-0 section-bg-countdown opacity-22 pointer-events-none"></div>
          <div className="absolute inset-0 bg-radial-gradient from-amber-500/10 to-transparent opacity-60"></div>
          
          <div className="relative z-10">
            <h3 className="font-serif text-amber-100 italic text-2xl font-light">
              Your Special Day
            </h3>
            <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-amber-300 mt-1">
              Counting the moments until your birthday
            </p>

          <div className="w-10 h-[1px] bg-amber-400/30 mx-auto my-5"></div>

          {/* Running Digital Timer Clock layout */}
          {isBirthdayToday ? (
            /* MAY 28 CELEBRATION MODE */
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="my-6 bg-gradient-to-b from-amber-950/40 via-yellow-950/20 to-stone-950 border border-amber-300/30 p-6 rounded-2xl max-w-xs mx-auto relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 text-amber-300/30 animate-spin opacity-20">
                <Sparkles className="h-20 w-20" />
              </div>

              <div className="relative z-10 space-y-3">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-amber-400/20 text-amber-300 mb-1">
                  <Heart className="h-5 w-5 fill-amber-300/40 text-amber-300" />
                </div>
                <h4 className="font-serif italic text-xl text-amber-200">
                  IT IS MAY 28TH!
                </h4>
                <p className="font-sans text-xs leading-relaxed text-stone-200 max-w-xs mx-auto font-light">
                  Today is Adinda's Day. The stars have aligned to celebrate you! The countdown has reached your special day. Open your heart to endless joy.
                </p>
                
                {/* Live mini time tracking clock to signify live heartbeat of the day */}
                <div className="pt-2 flex items-center justify-center gap-1 text-[10px] font-mono tracking-widest text-amber-300 uppercase">
                  <Clock className="h-3 w-3 animate-pulse" />
                  <span>Sweetest Day of the Year</span>
                </div>
              </div>
            </motion.div>
          ) : (
            /* STANDARD DOWNWARD CLOCK COUNTDOWN */
            <div className="grid grid-cols-4 gap-2.5 max-w-xs mx-auto my-6 justify-center">
              <div className="flex flex-col bg-white/5 border border-white/10 p-2 rounded-xl backdrop-blur-xs">
                <span className="font-mono text-2xl font-light text-amber-200">{timeLeft.days}</span>
                <span className="text-[9px] text-stone-300 uppercase tracking-widest font-sans mt-1">Days</span>
              </div>
              <div className="flex flex-col bg-white/5 border border-white/10 p-2 rounded-xl backdrop-blur-xs">
                <span className="font-mono text-2xl font-light text-amber-200">{timeLeft.hours}</span>
                <span className="text-[9px] text-stone-300 uppercase tracking-widest font-sans mt-1">Hours</span>
              </div>
              <div className="flex flex-col bg-white/5 border border-white/10 p-2 rounded-xl backdrop-blur-xs">
                <span className="font-mono text-2xl font-light text-amber-200">{timeLeft.minutes}</span>
                <span className="text-[9px] text-stone-300 uppercase tracking-widest font-sans mt-1">Mins</span>
              </div>
              <div className="flex flex-col bg-white/5 border border-white/10 p-2 rounded-xl backdrop-blur-xs">
                <span className="font-mono text-2xl font-light text-amber-200">{timeLeft.seconds}</span>
                <span className="text-[9px] text-stone-300 uppercase tracking-widest font-sans mt-1">Secs</span>
              </div>
            </div>
          )}

            <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-stone-300 uppercase tracking-widest">
              <Calendar className="h-3.5 w-3.5 text-amber-400" />
              <span>May 28th Specials</span>
            </div>
          </div>
        </section>

        {/* 4. MEMORIES GRID FLOW */}
        <section id="memories-gallery" className="py-16 px-6 relative bg-brand-cream/20 overflow-hidden">
          <div className="absolute inset-0 section-bg-memories opacity-20 pointer-events-none"></div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(251,249,244,0.9),rgba(251,249,244,0.76))] pointer-events-none"></div>
          <div className="relative z-10 flex flex-col items-center text-center">
            <h3 className="font-serif text-3xl italic font-medium">
              Memories of You
            </h3>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand-gold-dark mt-1">
              Some moments I never want to forget
            </p>
            <p className="font-sans text-xs text-stone-600 font-light max-w-xs mt-3">
              "Every photo here holds a memory I silently treasure."
            </p>
            <div className="w-12 h-[1px] bg-brand-champagne my-6"></div>
          </div>

          {/* Luxury 2x2 grid of memories omitting portrait slide duplicates */}
          <div className="grid grid-cols-2 gap-3.5 mt-2">
            {MEMORY_PHOTOS.slice(1, 5).map((pic, idx) => (
              <div 
                key={pic.id}
                className="flex flex-col space-y-2 bg-white p-2.5 rounded-xl border border-stone-200/50 shadow-md group relative overflow-hidden"
              >
                <div className="aspect-[4/5] rounded-lg overflow-hidden bg-stone-100">
                  <img 
                    src={pic.url} 
                    alt={pic.caption} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale-15 group-hover:scale-105 duration-500" 
                  />
                </div>
                <div className="text-left">
                  <span className="font-mono text-[8px] text-brand-gold uppercase tracking-wider block">
                    {pic.date}
                  </span>
                  <p className="font-serif text-[10.5px] leading-snug font-medium text-stone-800 line-clamp-2 mt-0.5">
                    {pic.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. DAILY AGENDA SECTION */}
        <section id="daily-agenda" className="py-16 px-6 bg-white/55 relative overflow-hidden">
          <div className="absolute inset-0 section-bg-agenda opacity-65 pointer-events-none"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(193,147,67,0.08),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(221,198,143,0.18),transparent_34%)] pointer-events-none"></div>
          <div className="absolute right-[-12%] top-[10%] h-36 w-36 rounded-full bg-brand-gold/10 blur-3xl pointer-events-none"></div>
          <div className="absolute left-[-10%] bottom-[8%] h-32 w-32 rounded-full bg-amber-100/60 blur-3xl pointer-events-none"></div>
          <div className="relative z-10 text-center max-w-xs mx-auto">
            <h3 className="font-serif text-3xl italic text-stone-900">
              Daily Agenda
            </h3>
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-brand-gold-dark mt-1">
              Random plan for the day
            </p>
            <p className="font-sans text-xs text-stone-600 font-light leading-relaxed mt-3">
              Tepat waktu dan pakaian yang kamu rasa paling cantik.
            </p>
          </div>

          <div className="relative z-10 mt-8 max-w-sm mx-auto rounded-[28px] border border-brand-champagne/50 bg-gradient-to-b from-brand-cream/80 to-white shadow-xl p-3">
            <div className="flex items-center justify-between px-2 pb-3">
              <div className="flex items-center gap-2 text-brand-gold-dark">
                <Compass className="h-4 w-4" />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
                  Scroll Agenda
                </span>
              </div>
              <span className="text-[10px] font-sans text-stone-500">
                {DAILY_AGENDA.length} activities
              </span>
            </div>

            <div className="max-h-[460px] overflow-y-auto pr-1 space-y-3 no-scrollbar">
              {DAILY_AGENDA.map((agenda, index) => (
                <motion.div
                  key={agenda.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  className="rounded-2xl border border-stone-200/70 bg-white/90 p-4 shadow-sm"
                >
                  <div className="min-w-0">
                    <span className="inline-flex items-center rounded-full bg-brand-cream px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-brand-gold-dark">
                      Agenda {index + 1}
                    </span>
                    <div className="mt-3 flex items-center gap-2">
                      <Clock className="h-4 w-4 text-brand-gold" />
                      <h4 className="font-serif text-lg text-stone-900">
                        {agenda.time}
                      </h4>
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-stone-600">
                      <MapPin className="h-4 w-4 text-brand-gold" />
                      <span className="font-sans text-xs">{agenda.place}</span>
                    </div>
                    <h5 className="mt-3 font-serif text-base text-stone-900">
                      {agenda.title}
                    </h5>
                    <p className="mt-2 font-sans text-[11px] leading-relaxed text-stone-600">
                      {agenda.note}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. LOVE LETTER SECTION */}
        <section id="love-letter" className="py-14 px-6 bg-brand-cream/40 relative overflow-hidden">
          <div className="absolute inset-0 section-bg-letter opacity-18 pointer-events-none"></div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(250,246,238,0.88),rgba(250,246,238,0.74))] pointer-events-none"></div>
          <div className="relative z-10 text-center mb-4">
            <h3 className="font-serif text-3xl italic text-stone-900">
              A Private Envelope
            </h3>
            <p className="font-sans text-[10px] uppercase font-semibold text-stone-600 tracking-[0.2em] mt-1">
              To Be Opened In Solitude
            </p>
          </div>

          {/* Interactive Envelope Wax-seal widget */}
          <InteractiveLetter />
        </section>

        {/* 7. WISH SECTION (GOLD PARCHMENT & MESSAGE BOX) */}
        <section id="wishes" className="py-14 px-6 relative bg-white/40 overflow-hidden">
          <div className="absolute inset-0 section-bg-wishes opacity-26 pointer-events-none"></div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(250,246,238,0.78))] pointer-events-none"></div>
          <LilyDivider />
          
          <WishesSection />
        </section>

        {/* 8. FINAL CLOSING CODA */}
        <section id="coda-closure" className="py-16 px-6 text-center space-y-8 bg-brand-ivory relative overflow-hidden">
          <div className="absolute inset-0 section-bg-coda-romance opacity-40 pointer-events-none"></div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(250,246,238,0.82),rgba(250,246,238,0.92)_42%,rgba(250,246,238,0.97)_100%)] pointer-events-none"></div>
          <div className="absolute right-[-16%] bottom-[14%] h-52 w-52 rounded-full bg-brand-gold/12 blur-3xl pointer-events-none"></div>
          <div className="absolute left-[-10%] top-[18%] h-40 w-40 rounded-full bg-emerald-100/35 blur-3xl pointer-events-none"></div>
          <div className="absolute inset-0 bg-[radial-gradient(#c19343_0.5px,transparent_0.5px)] opacity-[0.03] pointer-events-none"></div>

          <div className="relative z-10 space-y-4 max-w-xs mx-auto rounded-[28px] bg-white/58 px-4 py-5 shadow-[0_18px_40px_rgba(255,248,235,0.32)] backdrop-blur-[2px]">
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] font-semibold text-brand-gold block">
              Once Again...
            </span>
            
            <h4 className="font-serif italic text-2xl sm:text-3.5xl text-stone-950 leading-tight">
              Happy Birthday,<br /> Adinda Putri Nabillah
            </h4>

            {/* Cozy cinematic letter summary words */}
            <p className="font-sans text-xs sm:text-sm text-stone-800 leading-relaxed font-light mt-5">
              Thank you for being born. <br />
              Thank you for growing into someone this beautiful. <br />
              And thank you for letting me love you.
            </p>
          </div>

          <div className="relative z-10 flex flex-col items-center pt-6 max-w-xs mx-auto">
            <span className="font-serif italic text-stone-500 text-xs">With all my heart,</span>
            <span className="font-cursive text-4.5xl text-brand-gold mt-2">Arif</span>
            <span className="h-[1px] w-24 bg-gradient-to-r from-transparent via-brand-champagne to-transparent mt-4"></span>
          </div>

          {/* Photo card visual coda */}
          <div className="relative z-10 pt-1">
            <div className="mx-auto w-full max-w-[15rem] rounded-[1.8rem] border border-white/70 bg-white/72 p-3 shadow-[0_22px_50px_rgba(129,92,36,0.18)] backdrop-blur-sm sm:max-w-[16.5rem]">
              <div className="overflow-hidden rounded-[1.25rem] border border-brand-champagne/45 bg-brand-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]">
                <img
                  src={adinda9}
                  alt="Adinda and Arif in a beautiful mountain view"
                  className="h-auto w-full object-cover"
                />
              </div>
              <p className="px-2 pb-1 pt-3 font-serif text-[0.8rem] italic leading-relaxed text-stone-700 sm:text-[0.88rem]">
                Of all the beautiful views in this world, my favorite will always be the one that has you in it. Thank you for coming to my life sayang!
              </p>
            </div>
          </div>

          {/* Copyright signature details */}
          <div className="relative z-10 pt-10 text-[9px] font-mono text-stone-500 uppercase tracking-widest space-y-1">
            <p>© 2026 Crafted Specially For Adinda</p>
            <p>Made with love by Arif</p>
          </div>
        </section>

      </main>
      <SpeedInsights />
    </div>
  );
}
