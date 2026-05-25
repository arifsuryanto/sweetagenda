import { useEffect, useRef, useState } from "react";
import { Music, Volume2, VolumeX, Sparkles } from "lucide-react";

interface AudioPlayerProps {
  autoStartTrigger?: boolean;
}

export default function AudioPlayer({ autoStartTrigger = false }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [synthMode, setSynthMode] = useState<"ambient" | "stream">("ambient");
  
  const audioCtxRef = useRef<AudioContext | null>(null);
  const isPlayingRef = useRef(false);
  const activeNodesRef = useRef<AudioNode[]>([]);
  const timeoutIdsRef = useRef<number[]>([]);
  const audioStreamRef = useRef<HTMLAudioElement | null>(null);

  // Initialize stream audio with beautiful, slow, romantic piano track
  useEffect(() => {
    // Elegant soft royalty-free cinematic piano track
    const audio = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"); // Backup slow synth-like stream
    audio.loop = true;
    audio.volume = 0.35;
    audioStreamRef.current = audio;

    return () => {
      audio.pause();
    };
  }, []);

  // Sync state with pointer ref to prevent state desync in closures
  useEffect(() => {
    isPlayingRef.current = isPlaying;
    if (isPlaying) {
      if (synthMode === "ambient") {
        if (audioStreamRef.current) audioStreamRef.current.pause();
        startAmbientSynth();
      } else {
        stopAmbientSynth();
        audioStreamRef.current?.play().catch(() => {
          // Fallback to synth if stream blocked
          setSynthMode("ambient");
        });
      }
    } else {
      stopAmbientSynth();
      audioStreamRef.current?.pause();
    }
  }, [isPlaying, synthMode]);

  // Handle outside auto-start (e.g., when clicking "Open Your Gift")
  useEffect(() => {
    if (autoStartTrigger && !isPlaying) {
      setIsPlaying(true);
    }
  }, [autoStartTrigger]);

  const stopAmbientSynth = () => {
    // Clear all scheduled timeouts
    timeoutIdsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutIdsRef.current = [];

    // Stop and disconnect all active audio source/gain nodes
    activeNodesRef.current.forEach((node) => {
      try {
        if ("stop" in node) {
          (node as AudioScheduledSourceNode).stop();
        }
        node.disconnect();
      } catch (e) {
        // Safe skip if already finished
      }
    });
    activeNodesRef.current = [];
  };

  const startAmbientSynth = () => {
    stopAmbientSynth();

    // Check if AudioContext exists, otherwise create it
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }

    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    // Set up a gorgeous romantic delay/echo structure for dreamlike spaciousness
    const delayNode = ctx.createDelay(2.0);
    delayNode.delayTime.value = 0.6; // 600ms elegant lag

    const delayFeedback = ctx.createGain();
    delayFeedback.gain.value = 0.45; // high feedback for echoing skies

    const ambientGain = ctx.createGain();
    ambientGain.gain.value = 0.12; // warm comfortable background volume

    // Connect feedback loop
    delayNode.connect(delayFeedback);
    delayFeedback.connect(delayNode);

    // Filter nodes for high-end warm analog tone
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(950, ctx.currentTime);

    // Route links: sources/synth -> filter -> delay/master -> destination
    filter.connect(ctx.destination);
    filter.connect(delayNode);
    delayNode.connect(ambientGain);
    ambientGain.connect(ctx.destination);

    // Composition variables
    // Beautiful chord sequence in G major / E minor:
    // Chord 1: Em9 (E, G, B, D, F#) — dreamy, nostalgic
    // Chord 2: Cmaj9 (C, E, G, B, D) — pure, elegant
    // Chord 3: Gmaj7 (G, B, D, F#) — warm home
    // Chord 4: Bm7 (B, D, F#, A) — soft resolution
    const progressions = [
      [82.41, 196.00, 246.94, 293.66, 369.99], // E3, G3, B3, D4, F#4 (Em9)
      [65.41, 164.81, 196.00, 246.94, 293.66], // C3, E3, G3, B3, D4 (Cmaj9)
      [98.00, 146.83, 185.00, 220.00, 293.66], // G3, D3, F#3, A3, D4 (Gmaj7)
      [116.54, 146.83, 220.00, 293.66, 369.99], // A# / Bm progression variation
    ];

    // High pentatonic beautiful notes as soft random melody stars
    const pentatonicNotes = [440.00, 493.88, 587.33, 659.25, 783.99, 880.00, 987.77]; // A4, B4, D5, E5, G5, A5, B5

    let index = 0;

    const playChord = () => {
      if (!isPlayingRef.current) return;

      const currentChord = progressions[index];
      const now = ctx.currentTime;

      // Soft ambient pulse note (bass)
      currentChord.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();

        // Sine wave for ultra pure vintage electric-piano or rhodes warm hum
        osc.type = idx === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, now);

        // Slow cinematic fade attack: 1.2s to peak, 3.8s total decay
        oscGain.gain.setValueAtTime(0, now);
        oscGain.gain.linearRampToValueAtTime(0.06 / currentChord.length, now + 1.2);
        oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.5);

        osc.connect(oscGain);
        oscGain.connect(filter);

        osc.start(now);
        osc.stop(now + 4.6);

        activeNodesRef.current.push(osc, oscGain);
      });

      // Play a lovely glittering high piano note on top
      if (Math.random() > 0.15) {
        const highNoteIndex = Math.floor(Math.random() * pentatonicNotes.length);
        const melodyFreq = pentatonicNotes[highNoteIndex];

        // Trigger two notes with a 0.25s gap to resemble a piano hand roll
        [0, 0.25].forEach((offset) => {
          const mOsc = ctx.createOscillator();
          const mGain = ctx.createGain();

          mOsc.type = "sine";
          // If second note, slightly harmonize or change frequency
          const pitch = offset > 0 ? melodyFreq * 1.5 : melodyFreq;
          mOsc.frequency.setValueAtTime(pitch, now + offset);

          mGain.gain.setValueAtTime(0, now + offset);
          mGain.gain.linearRampToValueAtTime(0.015, now + offset + 0.05);
          mGain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 1.8);

          // Connect directly to delay node for rich reverb
          mOsc.connect(mGain);
          mGain.connect(delayNode);

          mOsc.start(now + offset);
          mOsc.stop(now + offset + 2.0);

          activeNodesRef.current.push(mOsc, mGain);
        });
      }

      // Loop sequence
      index = (index + 1) % progressions.length;
      
      const timeoutId = window.setTimeout(playChord, 5200); // 5.2 seconds sequence loop
      timeoutIdsRef.current.push(timeoutId);
    };

    playChord();
  };

  const handleToggle = () => {
    setIsPlaying(!isPlaying);
  };

  const cycleMode = () => {
    const nextMode = synthMode === "ambient" ? "stream" : "ambient";
    setSynthMode(nextMode);
    
    // Resume context if browser blocked it
    if (audioCtxRef.current?.state === "suspended") {
      audioCtxRef.current.resume();
    }
  };

  return (
    <div 
      id="lily-audioplayer-container" 
      className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2"
    >
      {/* Small beautiful playing tag */}
      {isPlaying && (
        <span 
          id="music-playing-indicator"
          className="animate-fade-in flex items-center gap-1.5 rounded-full bg-stone-900/80 px-2.5 py-1 text-[10px] font-medium tracking-widest uppercase text-amber-100/90 shadow-lg backdrop-blur-md border border-amber-200/10"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-500"></span>
          </span>
          {synthMode === "ambient" ? "Adinda's Melody (Live Synth)" : "Piano Instrumental"}
        </span>
      )}

      <div className="flex items-center gap-1 bg-stone-950/90 text-amber-50 rounded-full p-1.5 shadow-2s border border-amber-200/20 shadow-amber-900/10 backdrop-blur-lg">
        {/* Synth Mode Toggle Button */}
        <button
          onClick={cycleMode}
          title={synthMode === "ambient" ? "Switch to Streaming Piano" : "Switch to Live Ambient Synth"}
          disabled={!isPlaying}
          className={`flex h-8 items-center gap-1 rounded-full px-2.5 text-xs transition-all ${
            !isPlaying 
              ? "opacity-30 cursor-not-allowed" 
              : "hover:bg-amber-200/10 text-amber-200"
          }`}
        >
          <Sparkles className={`h-3 w-3 ${synthMode === "ambient" && isPlaying ? "animate-pulse text-amber-300" : "text-amber-500/50"}`} />
          <span className="text-[10px] font-mono tracking-tighter uppercase hidden xs:inline">
            {synthMode === "ambient" ? "Synth" : "Piano"}
          </span>
        </button>

        {/* Master Play Button with Waveforms */}
        <button
          onClick={handleToggle}
          className="group relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-200 to-amber-400 text-stone-950 shadow-md transition-all hover:scale-105 active:scale-95 duration-300"
          aria-label={isPlaying ? "Mute music" : "Play romantic music"}
        >
          {isPlaying ? (
            <div className="flex items-end gap-[2px] h-3">
              <span className="w-[2px] h-1.5 bg-stone-950 rounded-full animate-[bounce_0.6s_infinite_alternate_100ms]"></span>
              <span className="w-[2px] h-3 bg-stone-950 rounded-full animate-[bounce_0.6s_infinite_alternate_300ms]"></span>
              <span className="w-[2px] h-2 bg-stone-950 rounded-full animate-[bounce_0.6s_infinite_alternate_200ms]"></span>
              <span className="w-[2px] h-full bg-stone-950 rounded-full animate-[bounce_0.6s_infinite_alternate_400ms]"></span>
            </div>
          ) : (
            <VolumeX className="h-4 w-4 text-stone-950" />
          )}
        </button>
      </div>
      
      {/* Fine text indicator */}
      <span className="text-[10px] text-stone-400 font-mono italic tracking-tight select-none">
        Play this while reading.
      </span>
    </div>
  );
}
