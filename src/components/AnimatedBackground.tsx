import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';
import { useTheme } from '../context/ThemeContext';
import { usePortfolio } from '../context/PortfolioContext';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isCyan: boolean;
  pulseOffset: number;
}

const ROUTE_GLOW_POSITIONS: Record<string, { primary: string; secondary: string }> = {
  '/': { primary: 'translate(18%, -12%)', secondary: 'translate(74%, 24%)' },
  '/about': { primary: 'translate(66%, -8%)', secondary: 'translate(18%, 42%)' },
  '/skills': { primary: 'translate(35%, 5%)', secondary: 'translate(80%, 55%)' },
  '/projects': { primary: 'translate(14%, 14%)', secondary: 'translate(76%, -6%)' },
  '/experience': { primary: 'translate(70%, 10%)', secondary: 'translate(22%, 60%)' },
  '/achievements': { primary: 'translate(48%, -10%)', secondary: 'translate(15%, 45%)' },
  '/contact': { primary: 'translate(24%, 8%)', secondary: 'translate(72%, 44%)' },
};

export const AnimatedBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { pathname } = useLocation();
  const { theme } = useTheme();
  const { cmsConfig } = usePortfolio();
  const prefersReduced = useReducedMotion();

  const isDark = theme === 'dark';
  const effectsEnabled = cmsConfig.appearance.backgroundEffects !== false;
  const animationsEnabled = cmsConfig.appearance.animationsEnabled !== false && !prefersReduced;
  const glowPos = ROUTE_GLOW_POSITIONS[pathname] || ROUTE_GLOW_POSITIONS['/'];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !effectsEnabled || !animationsEnabled) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];

    const mouse = { x: -9999, y: -9999, active: false };

    const initParticles = () => {
      const area = width * height;
      const count = Math.min(64, Math.max(24, Math.floor(area / 28000)));
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        radius: 1.3 + Math.random() * 1.6,
        isCyan: idx % 2 === 0,
        pulseOffset: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    let time = 0;

    const render = () => {
      if (document.visibilityState === 'hidden') {
        animFrame = window.requestAnimationFrame(render);
        return;
      }

      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      const maxDist = width < 640 ? 105 : 145;
      const mouseDist = 175;

      // Subtle mouse cursor aura
      if (mouse.active) {
        const aura = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 190);
        aura.addColorStop(
          0,
          isDark ? 'rgba(34, 211, 238, 0.11)' : 'rgba(37, 99, 235, 0.07)'
        );
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = aura;
        ctx.fillRect(mouse.x - 190, mouse.y - 190, 380, 380);
      }

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < mouseDist) {
            const force = ((mouseDist - dist) / mouseDist) * 0.014;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        // Gentle velocity damping & clamping
        p.vx *= 0.992;
        p.vy *= 0.992;
        const speed = Math.hypot(p.vx, p.vy);
        if (speed > 0.75) {
          p.vx = (p.vx / speed) * 0.75;
          p.vy = (p.vy / speed) * 0.75;
        } else if (speed < 0.16) {
          p.vx += (Math.random() - 0.5) * 0.04;
          p.vy += (Math.random() - 0.5) * 0.04;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        // Connections to neighboring particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isDark ? 0.22 : 0.13);
            ctx.strokeStyle =
              p.isCyan || q.isCyan
                ? `rgba(34, 211, 238, ${alpha.toFixed(3)})`
                : `rgba(59, 130, 246, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        // Connection to mouse pointer
        if (mouse.active) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mdist = Math.hypot(mdx, mdy);
          if (mdist < mouseDist) {
            const mAlpha = (1 - mdist / mouseDist) * (isDark ? 0.38 : 0.22);
            ctx.strokeStyle = `rgba(34, 211, 238, ${mAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        // Draw glowing node
        const pulse = 0.78 + 0.22 * Math.sin(time * 1.8 + p.pulseOffset);
        const nodeAlpha = (isDark ? 0.65 : 0.45) * pulse;
        ctx.fillStyle = p.isCyan
          ? `rgba(34, 211, 238, ${nodeAlpha.toFixed(3)})`
          : `rgba(59, 130, 246, ${nodeAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animFrame = window.requestAnimationFrame(render);
    };

    animFrame = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animFrame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [effectsEnabled, animationsEnabled, isDark]);

  if (!effectsEnabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 select-none"
    >
      {/* Subtle Digital Grid */}
      <div className="absolute inset-0 bg-navy-grid opacity-70 dark:opacity-100 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_92%)]" />

      {/* Moving Blue & Cyan Gradient Auroras (smoothly shift between pages) */}
      <div
        style={{ transform: glowPos.primary }}
        className="absolute top-0 left-0 w-[560px] h-[440px] rounded-full bg-blue-600/12 dark:bg-blue-600/20 blur-[140px] transition-transform duration-1000 ease-out"
      />
      <div
        style={{ transform: glowPos.secondary }}
        className="absolute top-0 left-0 w-[480px] h-[380px] rounded-full bg-cyan-500/10 dark:bg-cyan-400/15 blur-[140px] transition-transform duration-1000 ease-out"
      />

      {/* Floating Tech Geometry Accents */}
      {animationsEnabled && (
        <>
          <div className="animate-float-slow absolute top-[18%] right-[9%] w-24 h-24 rounded-full border border-cyan-500/15 dark:border-cyan-400/15 hidden md:block" />
          <div className="animate-float-reverse absolute bottom-[18%] left-[7%] w-16 h-16 rounded-2xl border border-blue-500/15 dark:border-blue-400/15 rotate-12 hidden md:block" />
          <div className="animate-float-slow absolute top-[55%] right-[16%] w-2.5 h-2.5 rounded-full bg-cyan-400/40 blur-[1px] hidden lg:block" />
        </>
      )}

      {/* Interactive Particle & Network Connection Canvas */}
      {animationsEnabled && <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />}
    </div>
  );
};
