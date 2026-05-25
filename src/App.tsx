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
  ArrowRight,
  User,
  Instagram,
  ChevronLeft,
  Music,
  Lock,
  LockKeyhole,
  X
} from "lucide-react";

import LilyParticles from "./components/LilyParticles";
import AudioPlayer from "./components/AudioPlayer";
import InteractiveLetter from "./components/InteractiveLetter";
import WishesSection from "./components/WishesSection";
import { LilyDivider, LilyCorner, LilyBloom } from "./components/LilyDecorations";
import { DAILY_AGENDA, MASTER_AGENDA_PASSWORD, MEMORY_PHOTOS } from "./data";

export default function App() {
  // Gate screen logic (Closed gift overlay)
  const [isOpened, setIsOpened] = useState(false);
  const [audioStart, setAudioStart] = useState(false);

  // Active portrait photo index
  const [activePhoto, setActivePhoto] = useState(0);
  const [now, setNow] = useState(new Date());
  const [selectedAgendaId, setSelectedAgendaId] = useState<string | null>(null);
  const [agendaCodeInput, setAgendaCodeInput] = useState("");
  const [agendaCodeError, setAgendaCodeError] = useState("");
  const [manuallyUnlockedAgendaIds, setManuallyUnlockedAgendaIds] = useState<string[]>([]);
  const [celebratedAgendaIds, setCelebratedAgendaIds] = useState<string[]>([]);
  const [revealBurstAgendaId, setRevealBurstAgendaId] = useState<string | null>(null);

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

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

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

  const getAgendaUnlockDate = (unlockTime: string) => {
    const [hours, minutes] = unlockTime.split(":").map(Number);
    const unlockDate = new Date(now);
    unlockDate.setHours(hours, minutes, 0, 0);
    return unlockDate;
  };

  const isAgendaTimeUnlocked = (unlockTime: string) => now >= getAgendaUnlockDate(unlockTime);

  const isAgendaUnlocked = (agendaId: string, unlockTime: string) =>
    manuallyUnlockedAgendaIds.includes(agendaId) || isAgendaTimeUnlocked(unlockTime);

  const selectedAgenda = DAILY_AGENDA.find((agenda) => agenda.id === selectedAgendaId) ?? null;
  const selectedAgendaUnlocked = selectedAgenda
    ? isAgendaUnlocked(selectedAgenda.id, selectedAgenda.unlockTime)
    : false;

  const handleAgendaClick = (agendaId: string) => {
    setSelectedAgendaId(agendaId);
    setAgendaCodeInput("");
    setAgendaCodeError("");
  };

  const closeAgendaModal = () => {
    setSelectedAgendaId(null);
    setAgendaCodeInput("");
    setAgendaCodeError("");
  };

  const handleUnlockAgenda = () => {
    if (!selectedAgenda) return;

    if (isAgendaTimeUnlocked(selectedAgenda.unlockTime)) {
      setAgendaCodeError("");
      return;
    }

    if (agendaCodeInput.trim().toUpperCase() === MASTER_AGENDA_PASSWORD) {
      setManuallyUnlockedAgendaIds((prev) =>
        prev.includes(selectedAgenda.id) ? prev : [...prev, selectedAgenda.id]
      );
      setRevealBurstAgendaId(selectedAgenda.id);
      setCelebratedAgendaIds((prev) =>
        prev.includes(selectedAgenda.id) ? prev : [...prev, selectedAgenda.id]
      );
      setAgendaCodeError("");
      return;
    }

    setAgendaCodeError("Password belum cocok. Coba lagi atau tunggu sampai waktunya tiba.");
  };

  const maskLocation = (place: string) => {
    const visibleChars = 5;
    if (place.length <= visibleChars) {
      return "*".repeat(place.length);
    }

    return `${place.slice(0, visibleChars)}${"*".repeat(Math.max(3, place.length - visibleChars))}`;
  };

  useEffect(() => {
    if (!selectedAgenda) return;

    const unlockedByTime =
      isAgendaTimeUnlocked(selectedAgenda.unlockTime) &&
      !celebratedAgendaIds.includes(selectedAgenda.id);

    if (!unlockedByTime) return;

    setRevealBurstAgendaId(selectedAgenda.id);
    setCelebratedAgendaIds((prev) =>
      prev.includes(selectedAgenda.id) ? prev : [...prev, selectedAgenda.id]
    );
  }, [selectedAgenda, now, celebratedAgendaIds]);

  useEffect(() => {
    if (!revealBurstAgendaId) return;

    const timeout = window.setTimeout(() => {
      setRevealBurstAgendaId(null);
    }, 2200);

    return () => window.clearTimeout(timeout);
  }, [revealBurstAgendaId]);

  return (
    <div id="app-root-container" className="relative min-h-screen bg-brand-cream/60 flex justify-center selection:bg-brand-champagne/40">
      
      {/* Drifting Lily Petals in background */}
      <LilyParticles />

      {/* Gifting Audio System */}
      <AudioPlayer autoStartTrigger={audioStart} />

      {/* CLOSED ENTRANCE GATE SCREEN */}
      <AnimatePresence>
        {!isOpened && (
          <motion.div
            key="gate"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 text-center"
            style={{
              backgroundImage: "radial-gradient(ellipse at center, #faf8f5 0%, #ebdcb9 100%)",
            }}
          >
            {/* Elegant luxury framing */}
            <div className="absolute inset-4 border border-brand-gold/25 rounded-2xl pointer-events-none"></div>
            <div className="absolute inset-6 border border-brand-gold/10 rounded-2xl pointer-events-none"></div>

            {/* Corner Filigrees on Gate */}
            <LilyCorner position="top-left" />
            <LilyCorner position="top-right" />
            <LilyCorner position="bottom-left" />
            <LilyCorner position="bottom-right" />

            {/* Floating flower motif in Gate */}
            <div className="mb-1">
              <LilyBloom size={140} delay={0.2} />
            </div>

            {/* Floating Soft Gold Text Elements */}
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xs tracking-[0.3em] font-medium uppercase text-brand-gold-dark mb-2"
            >
              For Adinda
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="font-serif text-3.5xl sm:text-4.5xl text-stone-900 leading-tight font-medium tracking-tight px-2 max-w-md"
            >
              Happy Birthday,<br />
              <span className="font-cursive text-5xl sm:text-6xl text-brand-gold mt-1 block">
                Adinda Putri Nabillah
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="font-sans text-xs text-stone-600 tracking-wide mt-6 max-w-xs font-light"
            >
              "A small place on the internet made only for you."
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.85 }}
              className="font-sans text-[10px] text-stone-500 max-w-xs mt-3 leading-relaxed"
            >
              Made with love by someone who is endlessly grateful for your existence.
            </motion.p>

            {/* Tap Action to Open gift */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, type: "spring" }}
              className="mt-10"
            >
              <button
                onClick={handleOpenGift}
                className="group relative flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-800 text-stone-100 font-sans text-xs tracking-[0.2em] uppercase py-4 px-10 rounded-full shadow-luxury transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
              >
                <div className="absolute inset-0 rounded-full border border-amber-300/30 animate-pulse pointer-events-none"></div>
                <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500 animate-pulse mr-1" />
                <span>Open Your Gift</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CORE LUXURY BIRTHDAY WEBSITE CANVAS */}
      <main 
        id="lily-exclusive-shell" 
        className="w-full max-w-md bg-brand-ivory min-h-screen shadow-2xl relative border-x border-brand-champagne/45 flex flex-col justify-start overflow-hidden pb-16"
      >
        
        {/* UPPER HERO INTRODUCTION */}
        <section id="luxury-hero" className="relative pt-12 pb-16 px-6 text-center flex flex-col items-center">
          {/* Accent Ribbon */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-cream border border-brand-champagne/40 text-brand-gold-dark text-[10px] tracking-widest uppercase font-medium shadow-xs mb-6">
            <Heart className="h-3 w-3 text-brand-gold fill-brand-gold/20" />
            <span>Private Tribute</span>
          </div>

          <p className="font-cursive text-3.5xl text-brand-gold mb-1">Adinda Putri Nabillah</p>
          <h2 className="font-serif italic text-xl text-stone-700 tracking-tight font-light">
            My Beautiful Lily Flower
          </h2>

          {/* Core Blooming Lily center animation */}
          <div className="my-8">
            <LilyBloom size={135} delay={0.5} />
          </div>

          <h3 className="font-sans text-[10px] uppercase font-bold tracking-[0.25em] text-stone-400">
            Arif's Digital Present
          </h3>
          <p className="font-sans text-xs text-stone-500 font-light max-w-xs leading-relaxed mt-2 italic">
            "Every petal of code has been woven to celebrate the girl who is my safe refuge."
          </p>

          <LilyDivider />
        </section>

        {/* 1. OPENING MESSAGE SECTION */}
        <section id="opening-quote" className="py-12 px-6 text-center bg-brand-cream/30 relative overflow-hidden">
          <div className="absolute inset-0 bg-radial-gradient from-white to-transparent opacity-40"></div>
          
          <div className="relative max-w-xs mx-auto space-y-5">
            <p className="font-serif italic text-lg sm:text-xl text-stone-800 leading-relaxed font-normal">
              “Among all beautiful things in this world, meeting you will always be my favorite.”
            </p>
            <div className="w-8 h-[1px] bg-brand-gold/30 mx-auto my-3"></div>
            <p className="font-sans text-xs text-stone-500 font-light leading-relaxed">
              “If lilies symbolize purity and beauty, <br />
              then they remind me of you.”
            </p>
            
            {/* Fine line border accent */}
            <div className="w-3/4 h-[0.5px] bg-gradient-to-r from-transparent via-brand-champagne to-transparent mx-auto mt-6"></div>
          </div>
        </section>

        {/* 2. ABOUT HER SECTION */}
        <section id="about-her" className="py-16 px-6 relative bg-white/40">
          <h3 className="text-center font-serif text-3xl font-medium text-stone-950 tracking-tight italic">
            About Her
          </h3>
          <p className="text-center font-mono text-[9px] uppercase tracking-[0.2em] text-brand-gold-dark/80 mt-1">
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
                <div className="w-full aspect-square bg-stone-50 rounded overflow-hidden relative group">
                  <img 
                    src={MEMORY_PHOTOS[activePhoto].url} 
                    alt={MEMORY_PHOTOS[activePhoto].caption}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale-15 group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                  
                  {/* Photo Index Indicator */}
                  <span className="absolute bottom-2 left-2 text-[10px] font-mono text-white/90 bg-black/40 px-2 py-0.5 rounded-full uppercase tracking-widest">
                    Moment {activePhoto + 1}/6
                  </span>
                </div>

                {/* Polaroid Caption */}
                <p className="font-sans text-[11px] text-stone-500 font-mono tracking-tighter text-center italic mt-3 underline decoration-amber-200/40">
                  {MEMORY_PHOTOS[activePhoto].date}
                </p>
                <p className="font-serif text-xs leading-relaxed text-stone-700 font-medium text-center mt-2.5 px-1 min-h-[36px]">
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
            <h4 className="font-cursive text-3.5xl text-stone-900 tracking-wide">
              Adinda Putri Nabillah
            </h4>
            <p className="font-sans text-xs text-stone-600 leading-relaxed font-light mt-3">
              "The girl with the softest smile, <br />
              the warmest presence, <br />
              and the heart that unknowingly became my favorite home."
            </p>
          </div>

          <div className="absolute right-2 bottom-2 text-stone-300 pointer-events-none select-none">
            <User className="h-16 w-16 opacity-5" />
          </div>
        </section>

        {/* 3. COUNTDOWN TIMING SECTION */}
        <section id="countdown-date" className="py-14 px-6 text-center bg-stone-950 text-white relative">
          <div className="absolute inset-0 bg-radial-gradient from-amber-500/10 to-transparent opacity-60"></div>
          
          <h3 className="font-serif text-amber-100 italic text-2xl font-light">
            Your Special Day
          </h3>
          <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-amber-400 mt-1">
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
                <div className="pt-2 flex items-center justify-center gap-1 text-[10px] font-mono tracking-widest text-amber-400/80 uppercase">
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
                <span className="text-[9px] text-stone-400 uppercase tracking-widest font-sans mt-1">Days</span>
              </div>
              <div className="flex flex-col bg-white/5 border border-white/10 p-2 rounded-xl backdrop-blur-xs">
                <span className="font-mono text-2xl font-light text-amber-200">{timeLeft.hours}</span>
                <span className="text-[9px] text-stone-400 uppercase tracking-widest font-sans mt-1">Hours</span>
              </div>
              <div className="flex flex-col bg-white/5 border border-white/10 p-2 rounded-xl backdrop-blur-xs">
                <span className="font-mono text-2xl font-light text-amber-200">{timeLeft.minutes}</span>
                <span className="text-[9px] text-stone-400 uppercase tracking-widest font-sans mt-1">Mins</span>
              </div>
              <div className="flex flex-col bg-white/5 border border-white/10 p-2 rounded-xl backdrop-blur-xs">
                <span className="font-mono text-2xl font-light text-amber-200">{timeLeft.seconds}</span>
                <span className="text-[9px] text-stone-400 uppercase tracking-widest font-sans mt-1">Secs</span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-stone-400 uppercase tracking-widest">
            <Calendar className="h-3.5 w-3.5 text-amber-400" />
            <span>May 28th Specials</span>
          </div>
        </section>

        {/* 4. MEMORIES GRID FLOW */}
        <section id="memories-gallery" className="py-16 px-6 relative bg-brand-cream/20">
          <div className="flex flex-col items-center text-center">
            <h3 className="font-serif text-3xl italic font-medium">
              Memories of You
            </h3>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand-gold-dark mt-1">
              Some moments I never want to forget
            </p>
            <p className="font-sans text-xs text-stone-500 font-light max-w-xs mt-3">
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
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-stone-100">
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
        <section id="daily-agenda" className="py-16 px-6 bg-white/55 relative">
          <div className="text-center max-w-xs mx-auto">
            <h3 className="font-serif text-3xl italic text-stone-900">
              Daily Agenda
            </h3>
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-brand-gold-dark mt-1">
              Random plan for the day
            </p>
            <p className="font-sans text-xs text-stone-500 font-light leading-relaxed mt-3">
              Yang terlihat dulu hanya jamnya. Detail kegiatannya baru terbuka lewat kode atau saat waktunya tiba.
            </p>
          </div>

          <div className="mt-8 max-w-sm mx-auto rounded-[28px] border border-brand-champagne/50 bg-gradient-to-b from-brand-cream/80 to-white shadow-xl p-3">
            <div className="flex items-center justify-between px-2 pb-3">
              <div className="flex items-center gap-2 text-brand-gold-dark">
                <Compass className="h-4 w-4" />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
                  Scroll Agenda
                </span>
              </div>
              <span className="text-[10px] font-sans text-stone-400">
                6 activities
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
                  <button
                    type="button"
                    onClick={() => handleAgendaClick(agenda.id)}
                    className="w-full text-left"
                  >
                    {isAgendaUnlocked(agenda.id, agenda.unlockTime) ? (
                      <div className="flex items-start justify-between gap-3">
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
                          <p className="mt-2 font-sans text-[11px] leading-relaxed text-stone-500">
                            {agenda.note}
                          </p>
                        </div>
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-900 text-brand-champagne">
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      </div>
                    ) : (
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-flex items-center rounded-full bg-brand-cream px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-brand-gold-dark">
                          Agenda {index + 1}
                        </span>
                        <div className="mt-3 flex items-center gap-2">
                          <Clock className="h-4 w-4 text-brand-gold" />
                          <h4 className="font-serif text-lg text-stone-900">
                            {agenda.time}
                          </h4>
                        </div>
                        <div className="mt-2 flex items-center gap-2 text-stone-500">
                          <Lock className="h-3.5 w-3.5 text-brand-gold" />
                          <span className="font-sans text-[11px]">{maskLocation(agenda.place)}</span>
                        </div>
                        <p className="mt-3 font-sans text-[11px] leading-relaxed text-stone-500">
                          Klik untuk membuka detail agenda dengan kode, atau tunggu sampai jamnya tiba.
                        </p>
                      </div>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-900 text-brand-champagne">
                        <Lock className="h-4 w-4" />
                      </div>
                    </div>
                    )}
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <AnimatePresence>
          {selectedAgenda && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 flex items-center justify-center bg-stone-950/60 p-5"
            >
              <AnimatePresence>
                {revealBurstAgendaId === selectedAgenda.id && (
                  <>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.35 }}
                      animate={{ opacity: [0, 0.9, 0], scale: [0.35, 1.1, 1.8] }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 2.2, ease: "easeOut" }}
                      className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-gold/20 blur-3xl"
                    />

                    {[0, 1, 2, 3, 4, 5, 6, 7].map((item) => {
                      const positions = [
                        "left-[14%] top-[18%]",
                        "right-[16%] top-[20%]",
                        "left-[10%] bottom-[22%]",
                        "right-[12%] bottom-[18%]",
                        "left-[28%] top-[10%]",
                        "right-[28%] top-[12%]",
                        "left-[24%] bottom-[10%]",
                        "right-[22%] bottom-[12%]"
                      ];

                      return (
                        <motion.div
                          key={item}
                          initial={{ opacity: 0, y: 18, scale: 0.5, rotate: 0 }}
                          animate={{
                            opacity: [0, 1, 0],
                            y: [18, -18, -54],
                            x: [0, item % 2 === 0 ? 18 : -18, item % 2 === 0 ? 36 : -36],
                            scale: [0.5, 1, 0.85],
                            rotate: item % 2 === 0 ? [0, 18, 32] : [0, -18, -32]
                          }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 2.4, delay: item * 0.05, ease: "easeOut" }}
                          className={`pointer-events-none absolute ${positions[item]} text-brand-gold/75`}
                        >
                          <Sparkles className="h-5 w-5" />
                        </motion.div>
                      );
                    })}

                    {[0, 1, 2, 3, 4, 5].map((item) => {
                      const petals = [
                        "left-[20%] top-[28%]",
                        "right-[20%] top-[30%]",
                        "left-[18%] bottom-[26%]",
                        "right-[18%] bottom-[24%]",
                        "left-[50%] top-[14%]",
                        "left-[48%] bottom-[14%]"
                      ];

                      return (
                        <motion.div
                          key={`petal-${item}`}
                          initial={{ opacity: 0, y: 0, scale: 0.6, rotate: 0 }}
                          animate={{
                            opacity: [0, 0.9, 0],
                            y: [0, 20, 58],
                            x: [0, item % 2 === 0 ? 12 : -12, item % 2 === 0 ? 22 : -22],
                            scale: [0.6, 1, 0.8],
                            rotate: item % 2 === 0 ? [0, 24, 42] : [0, -24, -42]
                          }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 2.6, delay: 0.08 + item * 0.07, ease: "easeOut" }}
                          className={`pointer-events-none absolute ${petals[item]} text-rose-200/85`}
                        >
                          <Heart className="h-4 w-4 fill-current" />
                        </motion.div>
                      );
                    })}
                  </>
                )}
              </AnimatePresence>

              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="relative w-full max-w-sm overflow-hidden rounded-[28px] border border-brand-champagne/60 bg-brand-ivory p-5 shadow-2xl"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,#fff7e5_0%,transparent_48%)] opacity-90"></div>
                <div className="pointer-events-none absolute -top-20 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-brand-gold/10 blur-3xl"></div>

                <button
                  type="button"
                  onClick={closeAgendaModal}
                  className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-stone-900 text-brand-champagne"
                  aria-label="Close surprise"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="pr-10">
                  <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-brand-gold-dark">
                    Surprise Agenda
                  </p>
                  <h3 className="mt-2 font-serif text-2xl italic text-stone-900">
                    {selectedAgenda.time}
                  </h3>
                </div>

                {selectedAgendaUnlocked ? (
                  <div className="relative mt-6">
                    <motion.div
                      initial={
                        revealBurstAgendaId === selectedAgenda.id
                          ? { opacity: 0, y: 24, scale: 0.97 }
                          : false
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                      className="relative overflow-hidden rounded-[24px] border border-stone-200/80 bg-white/90 shadow-xl"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                          src={selectedAgenda.image}
                          alt={selectedAgenda.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/20 to-white/10"></div>

                        <motion.div
                          initial={
                            revealBurstAgendaId === selectedAgenda.id
                              ? { opacity: 0, y: 18 }
                              : false
                          }
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.45, delay: 0.12 }}
                          className="absolute inset-x-0 bottom-0 p-4 text-white"
                        >
                          <div className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 backdrop-blur-xs">
                            <Sparkles className="h-3 w-3 text-amber-200" />
                            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-amber-100">
                              Unlocked
                            </span>
                          </div>
                          <h4 className="mt-3 font-serif text-2xl italic leading-tight text-white">
                            {selectedAgenda.title}
                          </h4>
                          <p className="mt-2 max-w-[92%] font-sans text-xs leading-relaxed text-stone-200">
                            {selectedAgenda.tagline}
                          </p>
                        </motion.div>
                      </div>

                      <div className="relative space-y-4 p-4">
                        <div className="flex items-center gap-2 text-stone-600">
                          <MapPin className="h-4 w-4 text-brand-gold" />
                          <span className="font-sans text-xs">{selectedAgenda.place}</span>
                        </div>
                        <p className="font-sans text-xs leading-relaxed text-stone-500">
                          {selectedAgenda.note}
                        </p>
                        <div className="rounded-2xl border border-brand-champagne/45 bg-brand-cream/60 px-3 py-2.5">
                          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-brand-gold-dark">
                            Private reveal
                          </p>
                          <p className="mt-1 font-serif text-sm italic text-stone-700">
                            This little surprise opens just for the right moment.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                ) : (
                  <div className="mt-6 space-y-4">
                    <div className="rounded-2xl border border-dashed border-brand-gold/35 bg-white/70 p-4 text-center">
                      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-brand-cream text-brand-gold-dark">
                        <LockKeyhole className="h-5 w-5" />
                      </div>
                      <p className="mt-3 font-serif text-lg italic text-stone-900">
                        Surprise masih terkunci
                      </p>
                      <p className="mt-2 font-sans text-xs leading-relaxed text-stone-500">
                        Masukkan master password untuk buka sekarang, atau tunggu sampai jam {selectedAgenda.unlockTime}.
                      </p>
                    </div>

                    <div>
                      <label className="mb-2 block font-mono text-[9px] uppercase tracking-[0.22em] text-stone-500">
                        Master Password
                      </label>
                      <input
                        type="text"
                        value={agendaCodeInput}
                        onChange={(event) => {
                          setAgendaCodeInput(event.target.value.toUpperCase());
                          setAgendaCodeError("");
                        }}
                        placeholder="Masukkan password"
                        className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700 outline-none transition focus:border-brand-gold"
                      />
                    </div>

                    {agendaCodeError && (
                      <p className="text-xs text-rose-500">{agendaCodeError}</p>
                    )}

                    <button
                      type="button"
                      onClick={handleUnlockAgenda}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-900 px-4 py-3 text-xs uppercase tracking-[0.2em] text-brand-champagne transition hover:bg-stone-800"
                    >
                      <LockKeyhole className="h-4 w-4" />
                      <span>Unlock Agenda</span>
                    </button>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 6. LOVE LETTER SECTION */}
        <section id="love-letter" className="py-14 px-6 bg-brand-cream/40 relative">
          <div className="text-center mb-4">
            <h3 className="font-serif text-3xl italic text-stone-900">
              A Private Envelope
            </h3>
            <p className="font-sans text-[10px] uppercase font-semibold text-stone-400 tracking-[0.2em] mt-1">
              To Be Opened In Solitude
            </p>
          </div>

          {/* Interactive Envelope Wax-seal widget */}
          <InteractiveLetter />
        </section>

        {/* 7. WISH SECTION (GOLD PARCHMENT & MESSAGE BOX) */}
        <section id="wishes" className="py-14 px-6 relative bg-white/40">
          <LilyDivider />
          
          <WishesSection />
        </section>

        {/* 8. FINAL CLOSING CODA */}
        <section id="coda-closure" className="py-16 px-6 text-center space-y-8 bg-brand-ivory relative">
          <div className="absolute inset-0 bg-[radial-gradient(#c19343_0.5px,transparent_0.5px)] opacity-[0.03] pointer-events-none"></div>

          <div className="space-y-4 max-w-xs mx-auto">
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] font-semibold text-brand-gold block">
              Once Again...
            </span>
            
            <h4 className="font-serif italic text-2xl sm:text-3.5xl text-stone-950 leading-tight">
              Happy Birthday,<br /> Adinda Putri Nabillah
            </h4>

            {/* Cozy cinematic letter summary words */}
            <p className="font-sans text-xs sm:text-sm text-stone-700/90 leading-relaxed font-light mt-5">
              Thank you for being born. <br />
              Thank you for growing into someone this beautiful. <br />
              And thank you for letting me love you.
            </p>
          </div>

          <div className="flex flex-col items-center pt-6 max-w-xs mx-auto">
            <span className="font-serif italic text-stone-400 text-xs">With all my heart,</span>
            <span className="font-cursive text-4.5xl text-brand-gold mt-2">Arif</span>
            <span className="h-[1px] w-24 bg-gradient-to-r from-transparent via-brand-champagne to-transparent mt-4"></span>
          </div>

          {/* Lily Bloom visual coda */}
          <div className="pt-2">
            <LilyBloom size={100} delay={1.2} />
          </div>

          {/* Copyright signature details */}
          <div className="pt-10 text-[9px] font-mono text-stone-400/80 uppercase tracking-widest space-y-1">
            <p>© 2026 Crafted Specially For Adinda</p>
            <p>Made with Lily Theme by Arif</p>
          </div>
        </section>

      </main>
    </div>
  );
}
