import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { Heart } from "lucide-react";

import { LilyCorner } from "./LilyDecorations";

type EnvelopeGateProps = {
  onComplete: () => void;
};

type GatePhase = "idle" | "sealBreak" | "stringRelease" | "flapOpen" | "gateExit";

const COPY = {
  eyebrow: "FOR ADINDA",
  title: "Happy Birthday,",
  name: "Adinda Putri Nabillah",
  note: '"A small place on the internet made only for you."',
};

const CONFETTI = [
  { left: "14%", top: "26%", color: "#f5c5cf", rotate: -24 },
  { left: "23%", top: "16%", color: "#eddcb9", rotate: 12 },
  { left: "31%", top: "22%", color: "#c19343", rotate: 36 },
  { left: "40%", top: "14%", color: "#f7d4a7", rotate: -18 },
  { left: "53%", top: "18%", color: "#f2b4be", rotate: 15 },
  { left: "62%", top: "13%", color: "#f4dfba", rotate: -30 },
  { left: "73%", top: "23%", color: "#c19343", rotate: 28 },
  { left: "82%", top: "19%", color: "#f1c8d0", rotate: -12 },
];

export default function EnvelopeGate({ onComplete }: EnvelopeGateProps) {
  const [phase, setPhase] = useState<GatePhase>("idle");
  const timeoutsRef = useRef<number[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((timeout) => window.clearTimeout(timeout));
    };
  }, []);

  const queuePhase = (nextPhase: GatePhase, delay: number) => {
    const timeout = window.setTimeout(() => {
      setPhase(nextPhase);
    }, delay);

    timeoutsRef.current.push(timeout);
  };

  const playOpenChime = () => {
    const AudioContextCtor = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContextCtor();
    }

    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    const notes = [783.99, 987.77, 1174.66];
    notes.forEach((frequency, index) => {
      const start = ctx.currentTime + index * 0.1;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(frequency, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.03, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      osc.stop(start + 0.6);
    });
  };

  const startOpenSequence = () => {
    if (phase !== "idle") return;

    playOpenChime();
    setPhase("sealBreak");
    queuePhase("stringRelease", 320);
    queuePhase("flapOpen", 860);
    queuePhase("gateExit", 1620);

    const completeTimeout = window.setTimeout(() => {
      onComplete();
    }, 2050);

    timeoutsRef.current.push(completeTimeout);
  };

  const flapOpened = phase === "flapOpen" || phase === "gateExit";
  const gateExiting = phase === "gateExit";
  const confettiVisible = flapOpened;

  const confettiPieces = useMemo(() => CONFETTI, []);

  return (
    <motion.div
      key="gate"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      animate={{
        opacity: gateExiting ? 0 : 1,
        y: gateExiting ? -34 : 0,
        scale: gateExiting ? 0.985 : 1,
      }}
      transition={{ duration: 0.75, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden px-4 py-6 sm:px-6"
      style={{
        backgroundImage:
          "radial-gradient(circle at center, rgba(250,248,245,0.98) 0%, rgba(235,220,185,0.98) 100%)",
      }}
    >
      <div className="absolute inset-4 rounded-2xl border border-brand-gold/20 pointer-events-none" />
      <div className="absolute inset-6 rounded-2xl border border-brand-gold/10 pointer-events-none" />

      <LilyCorner position="top-left" />
      <LilyCorner position="top-right" />
      <LilyCorner position="bottom-left" />
      <LilyCorner position="bottom-right" />

      <div className="relative mx-auto flex w-full max-w-[44rem] items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.975 }}
          animate={{
            opacity: 1,
            y: phase === "sealBreak" ? -4 : 0,
            scale: phase === "sealBreak" ? 1.006 : 1,
          }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative aspect-[1.38/1] w-full max-w-[40rem] min-w-0 md:max-w-[42rem] lg:max-w-[46rem]"
        >
          <div className="envelope-paper absolute inset-[4%] rounded-[1.8rem] shadow-[0_30px_80px_-30px_rgba(129,92,36,0.42)] sm:rounded-[2.2rem] lg:rounded-[2.5rem]" />
          <div className="absolute inset-[4.8%] rounded-[1.5rem] border border-brand-gold/15 pointer-events-none sm:rounded-[2rem] lg:rounded-[2.2rem]" />

          <div className="absolute inset-x-[8%] top-[13%] z-10 flex flex-col items-center px-2 text-center sm:inset-x-[10%] sm:top-[15%] sm:px-8 lg:top-[14%]">
            <div className="w-full max-w-[22rem] rounded-[1.6rem] bg-[radial-gradient(circle_at_top,rgba(255,252,245,0.98),rgba(255,249,239,0.75)_56%,rgba(255,249,239,0)_100%)] px-3 pt-2 pb-4 sm:max-w-[28rem] sm:rounded-[2rem] sm:px-4 sm:pb-5 md:max-w-[29rem] md:px-5 lg:max-w-[30rem] lg:rounded-[2.2rem] lg:px-5 lg:pt-3 lg:pb-5">
              <motion.span
                animate={{ opacity: gateExiting ? 0 : 1, y: flapOpened ? -2 : 0 }}
                transition={{ duration: 0.32 }}
                className="font-sans text-[0.5rem] font-light uppercase tracking-[0.34em] text-brand-gold-dark sm:text-[0.7rem] md:text-[0.72rem] lg:text-[0.76rem]"
              >
                {COPY.eyebrow}
              </motion.span>
              <motion.h1
                animate={{ opacity: gateExiting ? 0 : 1, y: flapOpened ? -4 : 0 }}
                transition={{ duration: 0.38 }}
                className="mt-2.5 font-serif text-[1.2rem] leading-none text-stone-900 sm:mt-3 sm:text-[2.1rem] md:text-[2.15rem] lg:text-[2.35rem]"
              >
                {COPY.title}
              </motion.h1>
              <motion.p
                animate={{ opacity: gateExiting ? 0 : 1, y: flapOpened ? -5 : 0 }}
                transition={{ duration: 0.44 }}
                className="mt-1.5 whitespace-nowrap font-nameplate text-[2.02rem] leading-none text-brand-gold sm:mt-2 sm:text-[3.55rem] md:text-[3.85rem] lg:text-[4.1rem]"
              >
                {COPY.name}
              </motion.p>
            </div>
          </div>

          <div
            className="absolute bottom-[6%] left-[6%] right-[6%] top-[52%] rounded-b-[1.7rem] bg-gradient-to-b from-[#ecdcb7] via-[#dcc08e] to-[#d2b27d] shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] sm:rounded-b-[2rem]"
            style={{
              clipPath: "polygon(0 0, 50% 58%, 100% 0, 100% 100%, 0 100%)",
            }}
          />
          <div
            className="absolute bottom-[6%] left-[6%] right-[6%] top-[52%] opacity-30"
            style={{
              clipPath: "polygon(0 0, 50% 58%, 100% 0, 100% 100%, 0 100%)",
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.02) 50%)",
            }}
          />

          <motion.div
            animate={{
              rotateX: flapOpened ? -176 : 0,
              y: flapOpened ? -8 : 0,
              boxShadow: flapOpened
                ? "0 18px 40px -28px rgba(129, 92, 36, 0.18)"
                : "0 20px 48px -28px rgba(129, 92, 36, 0.35)",
            }}
            transition={{ duration: 0.74, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-[6%] right-[6%] top-[6%] z-20 origin-top"
            style={{ perspective: 1400 }}
          >
            <div
              className="envelope-paper h-[48%] rounded-t-[1.7rem] shadow-[0_18px_48px_-30px_rgba(129,92,36,0.45)] sm:rounded-t-[2rem]"
              style={{
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              }}
            />
          </motion.div>

          <motion.button
            type="button"
            onClick={startOpenSequence}
            disabled={phase !== "idle"}
            aria-label="Open envelope"
            animate={{
              scale: phase === "idle" ? [1, 1.03, 1] : phase === "sealBreak" ? 1.16 : 1,
              x: phase === "sealBreak" ? 1 : gateExiting ? 4 : 0,
              y:
                phase === "sealBreak"
                  ? 10
                  : phase === "stringRelease"
                    ? 24
                    : gateExiting
                      ? 12
                      : 0,
              rotate: phase === "sealBreak" ? -6 : gateExiting ? 8 : 0,
              opacity: gateExiting ? 0 : 1,
            }}
            transition={{
              duration: phase === "idle" ? 2.8 : 0.5,
              repeat: phase === "idle" ? Infinity : 0,
              ease: phase === "idle" ? "easeInOut" : [0.2, 0.9, 0.24, 1],
            }}
            className="absolute left-1/2 top-[69.5%] z-30 flex h-[4.55rem] w-[4.55rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#8f1d29]/35 bg-[radial-gradient(circle_at_35%_30%,#f78995_0%,#b9182f_38%,#8a1324_100%)] text-rose-50 shadow-[0_18px_38px_-18px_rgba(137,19,36,0.95)] outline-none transition-transform sm:top-[68%] sm:h-24 sm:w-24 focus-visible:ring-2 focus-visible:ring-rose-200/80"
          >
            <span className="pointer-events-none absolute inset-[8%] rounded-full border border-white/20" />
            <span className="pointer-events-none absolute inset-[18%] rounded-full border border-[#6f0f1a]/35" />
            <span className="pointer-events-none absolute inset-0 rounded-full opacity-60 blur-[1px]">
              <svg viewBox="0 0 100 100" className="h-full w-full fill-[#8f1626]">
                <path d="M50 8 61 16 74 14 80 27 92 34 90 47 96 60 87 69 86 82 73 85 65 95 52 91 39 95 31 85 18 82 17 69 8 60 14 47 12 34 24 27 30 14 43 16Z" />
              </svg>
            </span>
            <div className="relative flex flex-col items-center justify-center">
              <Heart className="h-6 w-6 fill-current sm:h-7 sm:w-7" />
              <span className="mt-1 text-[0.52rem] font-light uppercase tracking-[0.22em] sm:text-[0.62rem]">
                OPEN
              </span>
            </div>
          </motion.button>

          {confettiVisible && (
            <div className="pointer-events-none absolute inset-0 z-40">
              {confettiPieces.map((piece, index) => (
                <motion.span
                  key={`${piece.left}-${piece.top}`}
                  initial={{
                    opacity: 0,
                    x: 0,
                    y: 0,
                    scale: 0.2,
                    rotate: piece.rotate,
                  }}
                  animate={{
                    opacity: [0, 1, 0],
                    x: index % 2 === 0 ? -42 - index * 2 : 42 + index * 2,
                    y: 38 + index * 7,
                    scale: [0.2, 1, 0.6],
                    rotate: piece.rotate + 45,
                  }}
                  transition={{ duration: 0.95, ease: "easeOut", delay: 0.02 * index }}
                  className="absolute h-2.5 w-2.5 rounded-full"
                  style={{
                    left: piece.left,
                    top: piece.top,
                    backgroundColor: piece.color,
                  }}
                />
              ))}
            </div>
          )}

          <motion.div
            aria-hidden="true"
            animate={{
              opacity: phase !== "idle" ? [0, 0.9, 0] : 0,
            }}
            transition={{ duration: 0.74, ease: "easeOut" }}
            className="pointer-events-none absolute left-1/2 top-[69.5%] z-20 h-32 w-32 -translate-x-1/2 -translate-y-1/2 sm:top-[68%]"
          >
            <motion.span
              animate={{
                x: phase !== "idle" ? -34 : 0,
                y: phase !== "idle" ? -30 : 0,
                scale: phase !== "idle" ? 0.7 : 0.2,
                opacity: phase !== "idle" ? [0, 1, 0] : 0,
              }}
              transition={{ duration: 0.7 }}
              className="absolute left-1/2 top-1/2 text-rose-300"
            >
              <Heart className="h-3 w-3 fill-current" />
            </motion.span>
            <motion.span
              animate={{
                x: phase !== "idle" ? 30 : 0,
                y: phase !== "idle" ? -26 : 0,
                scale: phase !== "idle" ? 0.6 : 0.2,
                opacity: phase !== "idle" ? [0, 0.9, 0] : 0,
              }}
              transition={{ duration: 0.66, delay: 0.03 }}
              className="absolute left-1/2 top-1/2 text-amber-200"
            >
              <Heart className="h-2.5 w-2.5 fill-current" />
            </motion.span>
            <motion.span
              animate={{
                x: 0,
                y: phase !== "idle" ? -38 : 0,
                scale: phase !== "idle" ? 0.5 : 0.2,
                opacity: phase !== "idle" ? [0, 0.85, 0] : 0,
              }}
              transition={{ duration: 0.62, delay: 0.06 }}
              className="absolute left-1/2 top-1/2 text-rose-200"
            >
              <Heart className="h-2 w-2 fill-current" />
            </motion.span>
          </motion.div>

          <motion.p
            animate={{
              opacity: phase === "idle" ? 0.84 : 0,
              y: phase === "idle" ? 0 : 8,
            }}
            transition={{ duration: 0.25 }}
            className="absolute left-1/2 top-[82.8%] z-20 max-w-[12.5rem] -translate-x-1/2 px-3 text-center font-serif text-[0.62rem] italic leading-relaxed text-stone-600 sm:top-[81%] sm:max-w-[20rem] sm:px-4 sm:text-[0.84rem]"
          >
            {COPY.note}
          </motion.p>

          <motion.p
            animate={{
              opacity: phase === "idle" ? 0.76 : 0,
              y: phase === "idle" ? 0 : 10,
            }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-[-2.55rem] left-1/2 z-30 w-full -translate-x-1/2 px-6 text-center font-sans text-[0.54rem] font-light uppercase tracking-[0.28em] text-brand-gold-dark/80 sm:bottom-[-2.5rem] sm:text-[0.72rem]"
          >
            TAP THE HEART SEAL TO OPEN
          </motion.p>
        </motion.div>
      </div>
    </motion.div>
  );
}
