import { useEffect, useRef } from "react";

interface Petal {
  x: number;
  y: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  horizontalMovement: number;
  horizontalSpeed: number;
  verticalSpeed: number;
  opacity: number;
}

export default function LilyParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let petals: Petal[] = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Create a single petal
    const createPetal = (isInitial = false): Petal => {
      return {
        x: Math.random() * canvas.width,
        y: isInitial ? Math.random() * canvas.height : -20,
        size: Math.random() * 12 + 8, // 8px to 20px
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        horizontalMovement: Math.random() * 100,
        horizontalSpeed: Math.random() * 0.02 + 0.005,
        verticalSpeed: Math.random() * 0.8 + 0.5, // gentle drift
        opacity: Math.random() * 0.4 + 0.3, // Soft translucent
      };
    };

    // Initialize petals array
    const maxPetals = 45;
    for (let i = 0; i < maxPetals; i++) {
      petals.push(createPetal(true));
    }

    // Function to draw a delicate lily petal shape on canvas
    const drawPetal = (ctx: CanvasRenderingContext2D, petal: Petal) => {
      ctx.save();
      ctx.translate(petal.x, petal.y);
      ctx.rotate(petal.rotation);

      // We will draw a soft, cream-colored, curved organic petal shape
      // Path of the organic petal
      ctx.beginPath();
      // Side 1
      ctx.moveTo(0, -petal.size);
      ctx.quadraticCurveTo(petal.size * 0.5, -petal.size * 0.2, petal.size * 0.15, petal.size);
      // Bottom curve
      ctx.quadraticCurveTo(0, petal.size * 1.1, -petal.size * 0.15, petal.size);
      // Side 2
      ctx.quadraticCurveTo(-petal.size * 0.5, -petal.size * 0.2, 0, -petal.size);
      ctx.closePath();

      // Soft cream gradient with hint of gold and white glow
      const gradient = ctx.createLinearGradient(0, -petal.size, 0, petal.size);
      gradient.addColorStop(0, `rgba(255, 255, 255, ${petal.opacity})`);
      gradient.addColorStop(0.5, `rgba(254, 251, 243, ${petal.opacity * 0.95})`);
      gradient.addColorStop(1, `rgba(240, 225, 195, ${petal.opacity * 0.6})`); // hint of champagne gold at the base

      ctx.fillStyle = gradient;
      ctx.fill();

      // Soft white/gold highlight line in the middle of the petal for high fidelity detail
      ctx.beginPath();
      ctx.moveTo(0, -petal.size * 0.82);
      ctx.quadraticCurveTo(petal.size * 0.05, 0, 0, petal.size * 0.8);
      ctx.strokeStyle = `rgba(255, 255, 255, ${petal.opacity * 0.45})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.restore();
    };

    // Draw little soft sparkles (romantic glow particles)
    const drawSparkle = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, op: number) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(218, 165, 32, ${op})`; // gorgeous raw gold dust
      ctx.shadowBlur = 4;
      ctx.shadowColor = "rgba(193, 147, 67, 0.4)";
      ctx.fill();
      ctx.shadowBlur = 0; // reset
    };

    // Keep track of some ambient golden sparks as well
    const sparkles: { x: number; y: number; r: number; speedY: number; speedX: number; opacity: number; life: number }[] = [];
    const maxSparkles = 25;

    for (let i = 0; i < maxSparkles; i++) {
      sparkles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.5,
        speedY: -(Math.random() * 0.4 + 0.1), // floating upwards gently
        speedX: (Math.random() - 0.5) * 0.2,
        opacity: Math.random() * 0.6 + 0.2,
        life: Math.random() * 100,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Draw and update glowing dust sparks in the background
      sparkles.forEach((sparkle) => {
        drawSparkle(ctx, sparkle.x, sparkle.y, sparkle.r, sparkle.opacity);
        
        sparkle.y += sparkle.speedY;
        sparkle.x += sparkle.speedX;
        sparkle.life -= 0.2;

        // Reset if goes off screen or dies
        if (sparkle.y < -10 || sparkle.life <= 0) {
          sparkle.x = Math.random() * canvas.width;
          sparkle.y = canvas.height + 10;
          sparkle.opacity = Math.random() * 0.6 + 0.2;
          sparkle.life = Math.random() * 100;
        }
      });

      // 2. Draw and update lily petals in the foreground
      petals.forEach((petal) => {
        drawPetal(ctx, petal);

        petal.y += petal.verticalSpeed;
        petal.rotation += petal.rotationSpeed;
        
        // Horizontal swaying motion resembling real autumn leaf or petal drift
        petal.horizontalMovement += petal.horizontalSpeed;
        petal.x += Math.sin(petal.horizontalMovement) * 0.35;

        // Reset petal if goes off bottom or sides of screen
        if (petal.y > canvas.height + 20) {
          Object.assign(petal, createPetal(false));
        }
        if (petal.x > canvas.width + 20) {
          petal.x = -15;
        } else if (petal.x < -20) {
          petal.x = canvas.width + 15;
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-20 h-full w-full"
    />
  );
}
