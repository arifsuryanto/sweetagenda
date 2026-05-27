import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Sparkles } from "lucide-react";
import loveTrack from "../assets/Lana Del Rey - Love - LanaDelReyVEVO.mp3";

interface AudioPlayerProps {
  autoStartTrigger?: boolean;
}

export default function AudioPlayer({ autoStartTrigger = false }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioStreamRef = useRef<HTMLAudioElement | null>(null);

  // Initialize local birthday soundtrack
  useEffect(() => {
    const audio = new Audio(loveTrack);
    audio.loop = true;
    audio.volume = 0.42;
    audio.muted = false;
    audioStreamRef.current = audio;

    return () => {
      audio.pause();
    };
  }, []);

  useEffect(() => {
    const audio = audioStreamRef.current;
    if (!audio) return;

    audio.muted = isMuted;
  }, [isMuted]);

  useEffect(() => {
    const audio = audioStreamRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
      return;
    }

    audio.pause();
  }, [isPlaying]);

  // Handle outside auto-start (e.g., when clicking "Open Your Gift")
  useEffect(() => {
    if (autoStartTrigger && !isPlaying) {
      setIsPlaying(true);
    }
  }, [autoStartTrigger]);

  const handleToggle = () => {
    setIsPlaying(!isPlaying);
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
          {isMuted ? "Music muted" : "Lana Del Rey - Love"}
        </span>
      )}

      <div className="flex items-center gap-1 bg-stone-950/90 text-amber-50 rounded-full p-1.5 shadow-2s border border-amber-200/20 shadow-amber-900/10 backdrop-blur-lg">
        {/* Mute Toggle Button */}
        <button
          onClick={() => setIsMuted((prev) => !prev)}
          title={isMuted ? "Unmute music" : "Mute music"}
          disabled={!isPlaying}
          className={`flex h-8 items-center gap-1 rounded-full px-2.5 text-xs transition-all ${
            !isPlaying 
              ? "opacity-30 cursor-not-allowed" 
              : "hover:bg-amber-200/10 text-amber-200"
          }`}
        >
          {isMuted ? (
            <VolumeX className="h-3 w-3 text-amber-300" />
          ) : (
            <Sparkles className="h-3 w-3 animate-pulse text-amber-300" />
          )}
          <span className="text-[10px] font-mono tracking-tighter uppercase hidden xs:inline">
            {isMuted ? "Muted" : "Love"}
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
      <span className="text-[10px] text-stone-500 font-mono italic tracking-tight select-none">
        Play this while reading.
      </span>
    </div>
  );
}
