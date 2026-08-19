import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Video } from 'lucide-react';

export const BackgroundVideo: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const animFrameId = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle nodes for telemetry constellation
    const NUM_PARTICLES = 45;
    const particles = Array.from({ length: NUM_PARTICLES }).map((_, i) => ({
      baseX: (i / NUM_PARTICLES) * width + (Math.random() - 0.5) * 80,
      baseY: Math.random() * height,
      radius: Math.random() * 2.2 + 1,
      speedPhase: Math.random() * Math.PI * 2,
      amplitudeX: Math.random() * 40 + 20,
      amplitudeY: Math.random() * 50 + 20,
      opacity: Math.random() * 0.5 + 0.3,
    }));

    // Exact 8-second period loop (8000ms)
    const LOOP_DURATION = 8000;
    const startTime = performance.now();

    const render = (now: number) => {
      const elapsed = (now - startTime) % LOOP_DURATION;
      const progress = elapsed / LOOP_DURATION; // 0.0 to 1.0
      const theta = progress * Math.PI * 2;     // 0 to 2*PI (exact seamless trigonometric loop)

      // Clear with dark cinematic black
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      // 1. Draw Multi-Layered Spotify Green Harmonic Waves
      const WAVES = [
        { amplitude: 45, freq: 0.0035, phaseOffset: 0, yRatio: 0.35, color: 'rgba(30, 215, 96, 0.15)', fill: 'rgba(30, 215, 96, 0.03)' },
        { amplitude: 60, freq: 0.0025, phaseOffset: Math.PI / 3, yRatio: 0.52, color: 'rgba(30, 215, 96, 0.25)', fill: 'rgba(30, 215, 96, 0.05)' },
        { amplitude: 35, freq: 0.0045, phaseOffset: Math.PI, yRatio: 0.68, color: 'rgba(29, 185, 84, 0.18)', fill: 'rgba(29, 185, 84, 0.04)' },
        { amplitude: 50, freq: 0.0020, phaseOffset: Math.PI * 1.5, yRatio: 0.82, color: 'rgba(31, 223, 100, 0.12)', fill: 'rgba(31, 223, 100, 0.02)' },
      ];

      WAVES.forEach((wave) => {
        ctx.beginPath();
        const baseCy = height * wave.yRatio;

        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 12) {
          // Seamless cyclic 8s sinusoidal motion
          const y = baseCy + 
            Math.sin(x * wave.freq + theta + wave.phaseOffset) * wave.amplitude * (1 + 0.2 * Math.sin(theta)) +
            Math.cos(x * wave.freq * 0.5 - theta * 2) * (wave.amplitude * 0.35);
          
          if (x === 0) {
            ctx.lineTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.lineTo(width, height);
        ctx.closePath();

        ctx.fillStyle = wave.fill;
        ctx.fill();

        // Stroke line on top of wave
        ctx.beginPath();
        for (let x = 0; x <= width; x += 12) {
          const y = baseCy + 
            Math.sin(x * wave.freq + theta + wave.phaseOffset) * wave.amplitude * (1 + 0.2 * Math.sin(theta)) +
            Math.cos(x * wave.freq * 0.5 - theta * 2) * (wave.amplitude * 0.35);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = wave.color;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      // 2. Draw Moving Telemetry Particles & Interconnected Filaments
      const activePositions: { x: number; y: number; r: number; alpha: number }[] = [];

      particles.forEach((p) => {
        // Cyclic position mapping using sine/cosine of theta
        const px = p.baseX + Math.sin(theta + p.speedPhase) * p.amplitudeX;
        const py = p.baseY + Math.cos(theta + p.speedPhase) * p.amplitudeY;
        const alpha = p.opacity * (0.6 + 0.4 * Math.sin(theta * 2 + p.speedPhase));

        activePositions.push({ x: px, y: py, r: p.radius, alpha });

        // Draw particle glow
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(30, 215, 96, ${alpha})`;
        ctx.shadowColor = '#1ed760';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Connect close telemetry points with faint neon lines
      ctx.lineWidth = 0.7;
      for (let i = 0; i < activePositions.length; i++) {
        for (let j = i + 1; j < activePositions.length; j++) {
          const p1 = activePositions[i];
          const p2 = activePositions[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 150) {
            const lineAlpha = (1 - dist / 150) * 0.15 * Math.min(p1.alpha, p2.alpha);
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(30, 215, 96, ${lineAlpha})`;
            ctx.stroke();
          }
        }
      }

      // 3. Ambient Spotify Green Horizon Light Flare (cyclic breathing)
      const flareRadius = 400 + 60 * Math.sin(theta);
      const gradient = ctx.createRadialGradient(
        width / 2, height * 0.45, 10,
        width / 2, height * 0.45, flareRadius
      );
      gradient.addColorStop(0, 'rgba(30, 215, 96, 0.08)');
      gradient.addColorStop(0.5, 'rgba(30, 215, 96, 0.025)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      if (isPlaying) {
        animFrameId.current = requestAnimationFrame(render);
      }
    };

    animFrameId.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [isPlaying]);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
      {/* 8-Second Seamless Looping Canvas Video Stream */}
      <canvas 
        ref={canvasRef} 
        className="w-full h-full object-cover"
      />

      {/* Top & Bottom Vignette Overlays for deep contrast and typography readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/95 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-vignette opacity-70 pointer-events-none" />

      {/* Discrete Ambient Video Loop Status Tag (Interactive Play/Pause) */}
      <div className="absolute bottom-4 right-4 pointer-events-auto z-30 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 border border-[#282828] hover:border-[#1ed760]/40 backdrop-blur-md text-[11px] font-mono text-[#b3b3b3] shadow-lg transition-all">
        <Video className="w-3.5 h-3.5 text-[#1ed760]" />
        <span>8s Video Loop: 60 FPS</span>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="ml-1 p-1 rounded-full hover:bg-[#181818] text-white hover:text-[#1ed760] transition-colors cursor-pointer"
          title={isPlaying ? "Pause Ambient Motion" : "Play Ambient Motion"}
          aria-label={isPlaying ? "Pause Ambient Motion" : "Play Ambient Motion"}
        >
          {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
        </button>
      </div>
    </div>
  );
};
