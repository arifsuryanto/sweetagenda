import { motion } from "motion/react";

// Elegant golden/amber line divider centering a delicate white lily bloom SVG vector
export function LilyDivider() {
  return (
    <div className="my-8 flex items-center justify-center w-full max-w-md mx-auto py-2">
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-amber-200/50 to-amber-300/80"></div>
      <div className="mx-4 flex items-center gap-1.5 opacity-80 text-amber-500">
        <svg
          viewBox="0 0 100 100"
          className="h-7 w-7 fill-stone-50 drop-shadow-[0_2px_5px_rgba(212,175,55,0.15)]"
        >
          {/* Detailed custom white lily outline vector */}
          {/* Centered bulb */}
          <path
            d="M 50,15 C 47,35 40,45 20,45 C 40,45 47,55 50,85 C 53,55 60,45 80,45 C 60,45 53,35 50,15 Z"
            fill="url(#lilyGradient-gold)"
            stroke="rgba(212, 175, 55, 0.45)"
            strokeWidth="1"
          />
          {/* Petal layers inside */}
          <path
            d="M 50,30 C 49,42 44,48 32,48 C 44,48 49,54 50,70 C 51,54 56,48 68,48 C 56,48 51,42 50,30 Z"
            fill="#ffffff"
            stroke="rgba(212, 175, 55, 0.3)"
            strokeWidth="0.75"
          />
          {/* Pistils and stamens */}
          <path d="M 50,48 L 50,37" stroke="#c19343" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 50,48 L 44,40 M 44,40 L 41,41" stroke="#c19343" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M 50,48 L 56,40 M 56,40 L 59,41" stroke="#c19343" strokeWidth="1.2" strokeLinecap="round" />
          {/* Pistil heads */}
          <circle cx="50" cy="37" r="1.5" fill="#f5eedf" stroke="#a37832" strokeWidth="0.5" />
          <circle cx="41" cy="41" r="1.2" fill="#f5eedf" stroke="#a37832" strokeWidth="0.5" />
          <circle cx="59" cy="41" r="1.2" fill="#f5eedf" stroke="#a37832" strokeWidth="0.5" />

          {/* Gradient definitions */}
          <defs>
            <linearGradient id="lilyGradient-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#fdfbf7" />
              <stop offset="100%" stopColor="#ebdcb9" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-amber-200/50 to-amber-300/80"></div>
    </div>
  );
}

// Romantic ornamental corners to embed inside luxury gift cards
export function LilyCorner({ position = "top-left" }: { position?: "top-left" | "top-right" | "bottom-left" | "bottom-right" }) {
  const getOrientationClass = () => {
    switch (position) {
      case "top-left":
        return "top-3 left-3";
      case "top-right":
        return "top-3 right-3 rotate-90";
      case "bottom-left":
        return "bottom-3 left-3 -rotate-90";
      case "bottom-right":
        return "bottom-3 right-3 rotate-180";
    }
  };

  return (
    <div className={`absolute ${getOrientationClass()} pointer-events-none w-10 h-10 opacity-30 select-none`}>
      <svg viewBox="0 0 100 100" className="w-full h-full text-amber-500 fill-none">
        {/* Artistic luxury filigree and petals outline */}
        <path d="M 10,10 L 80,10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M 10,10 L 10,80" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        {/* Curved swirly flourish ornament */}
        <path d="M 15,15 C 30,15 45,30 45,45 C 30,45 15,30 15,15 Z" fill="currentColor" fillOpacity="0.08" />
        <path d="M 10,10 Q 30,12 40,25 Q 25,40 12,30 Z" stroke="currentColor" strokeWidth="1" />
        <path d="M 20,10 C 25,25 25,25 10,20" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="15" cy="15" r="2" fill="currentColor" />
      </svg>
    </div>
  );
}

// Single high fidelity, floating beautifully detailed botanical Lily outline
export function LilyBloom({ delay = 0, size = 120 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ 
        opacity: [0.75, 0.9, 0.75], 
        y: [0, -5, 0],
        rotate: [0, 2, -2, 0]
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
        delay: delay
      }}
      className="inline-block shrink-0 pointer-events-none select-none drop-shadow-[0_10px_20px_rgba(221,198,143,0.18)]"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 200 200" className="w-full h-full">
        {/* Intricate artistic botanical White Star Lily bloom vector */}
        <g stroke="#cfad65" strokeWidth="1.5" fill="none">
          {/* Petal 1 - Top Center */}
          <path d="M 100,100 C 100,50 90,20 100,10 C 110,20 100,50 100,100 L 100,100 Z" fill="#ffffff" fillOpacity="0.85" />
          {/* Petal 2 - Top Right */}
          <path d="M 100,100 C 130,60 160,50 178,38 C 160,70 130,85 100,100" fill="#ffffff" fillOpacity="0.85" />
          {/* Petal 3 - Bottom Right */}
          <path d="M 100,100 C 140,110 165,145 170,170 C 145,155 120,125 100,100" fill="#ffffff" fillOpacity="0.85" />
          {/* Petal 4 - Bottom Center */}
          <path d="M 100,100 C 100,140 110,175 100,190 C 90,175 100,140 100,100 Z" fill="#ffffff" fillOpacity="0.8" />
          {/* Petal 5 - Bottom Left */}
          <path d="M 100,100 C 60,125 35,155 30,170 C 35,145 60,110 100,100" fill="#ffffff" fillOpacity="0.8" />
          {/* Petal 6 - Top Left */}
          <path d="M 100,100 C 70,85 40,70 22,38 C 40,50 70,60 100,100" fill="#ffffff" fillOpacity="0.85" />

          {/* Inner Petal textures/shading lines for luxury sketch feel */}
          <path d="M 100,100 C 100,70 96,50 99,25" stroke="#eadcb9" strokeWidth="1" />
          <path d="M 100,100 C 115,80 135,74 150,60" stroke="#eadcb9" strokeWidth="1" />
          <path d="M 100,100 C 120,105 135,124 146,140" stroke="#eadcb9" strokeWidth="1" />
          <path d="M 100,100 C 100,120 104,150 101,170" stroke="#eadcb9" strokeWidth="1" />
          <path d="M 100,100 C 85,115 65,124 54,140" stroke="#eadcb9" strokeWidth="1" />
          <path d="M 100,100 C 80,90 65,74 50,60" stroke="#eadcb9" strokeWidth="1" />

          {/* Golden stamens and anthers bursting from centerpiece */}
          <g stroke="#c19343" strokeWidth="1.2">
            <path d="M 100,100 Q 105,80 108,70" />
            <path d="M 100,100 Q 115,90 128,82" />
            <path d="M 100,100 Q 115,110 122,118" />
            <path d="M 100,100 Q 95,115 90,122" />
            <path d="M 100,100 Q 80,105 70,108" />
            <path d="M 100,100 Q 85,85 78,74" />
          </g>

          {/* Anther Heads (the tips) */}
          <g fill="#a37832" stroke="#c19343" strokeWidth="0.5">
            <ellipse cx="108" cy="69" rx="3.5" ry="1.5" transform="rotate(-15 108 69)" />
            <ellipse cx="129" cy="81" rx="1.5" ry="3.5" transform="rotate(30 129 81)" />
            <ellipse cx="123" cy="119" rx="3.5" ry="1.5" transform="rotate(45 123 119)" />
            <ellipse cx="89" cy="123" rx="1.5" ry="3.5" transform="rotate(-30 89 123)" />
            <ellipse cx="69" cy="108" rx="3.5" ry="1.5" transform="rotate(60 69 108)" />
            <ellipse cx="77" cy="73" rx="1.5" ry="3.5" transform="rotate(-60 77 73)" />
          </g>
        </g>
        {/* Soft center glowing pistil */}
        <circle cx="100" cy="100" r="5" fill="#fdfbf7" stroke="#ddc68f" strokeWidth="1" />
        <circle cx="100" cy="100" r="1.5" fill="#cfad65" />
      </svg>
    </motion.div>
  );
}
