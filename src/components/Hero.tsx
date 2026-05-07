import { useEffect, useRef, useCallback } from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import MagneticButton from './MagneticButton';

interface Star {
  x: number;
  y: number;
  size: number;
  baseOpacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

interface Nebula {
  x: number;
  y: number;
  radius: number;
  color: string;
  opacity: number;
  drift: number;
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const starsRef = useRef<Star[]>([]);
  const shootingRef = useRef<ShootingStar[]>([]);
  const nebulaeRef = useRef<Nebula[]>([]);

  const initScene = useCallback((canvas: HTMLCanvasElement) => {
    const w = canvas.width;
    const h = canvas.height;

    // Stars
    const stars: Star[] = [];
    for (let i = 0; i < 300; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        size: Math.random() * 2 + 0.3,
        baseOpacity: Math.random() * 0.6 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2,
      });
    }
    starsRef.current = stars;

    // Nebulae
    const nebulae: Nebula[] = [
      { x: w * 0.2, y: h * 0.3, radius: 200, color: '14,165,233', opacity: 0.04, drift: 0.08 },
      { x: w * 0.75, y: h * 0.5, radius: 250, color: '56,189,248', opacity: 0.03, drift: -0.06 },
      { x: w * 0.5, y: h * 0.7, radius: 180, color: '125,211,252', opacity: 0.025, drift: 0.04 },
    ];
    nebulaeRef.current = nebulae;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      initScene(canvas);
    };

    const spawnShootingStar = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const angle = Math.PI / 6 + Math.random() * Math.PI / 6;
      const speed = 4 + Math.random() * 4;
      shootingRef.current.push({
        x: Math.random() * w * 0.8,
        y: Math.random() * h * 0.3,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 60 + Math.random() * 80,
        life: 0,
        maxLife: 40 + Math.random() * 30,
      });
    };

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      time++;

      ctx.clearRect(0, 0, w, h);

      // Deep space gradient
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.4, 0, w * 0.5, h * 0.4, w * 0.8);
      bg.addColorStop(0, '#0d1117');
      bg.addColorStop(0.5, '#0a0e14');
      bg.addColorStop(1, '#06080c');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Nebulae
      nebulaeRef.current.forEach(n => {
        n.x += n.drift * 0.1;
        const pulse = Math.sin(time * 0.005) * 0.01;
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.radius);
        grad.addColorStop(0, `rgba(${n.color}, ${n.opacity + pulse})`);
        grad.addColorStop(0.5, `rgba(${n.color}, ${(n.opacity + pulse) * 0.4})`);
        grad.addColorStop(1, `rgba(${n.color}, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(n.x - n.radius, n.y - n.radius, n.radius * 2, n.radius * 2);
      });

      // Mouse parallax offset
      const mx = (mouseRef.current.x / w - 0.5) * 2;
      const my = (mouseRef.current.y / h - 0.5) * 2;

      // Stars with parallax
      starsRef.current.forEach(star => {
        const parallaxFactor = star.size * 0.8;
        const sx = star.x + mx * parallaxFactor * 8;
        const sy = star.y + my * parallaxFactor * 8;

        const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset);
        const opacity = star.baseOpacity + twinkle * 0.25;

        ctx.beginPath();
        ctx.arc(sx, sy, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 220, 255, ${Math.max(0, opacity)})`;
        ctx.fill();

        // Glow for brighter stars
        if (star.size > 1.2) {
          ctx.beginPath();
          ctx.arc(sx, sy, star.size * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(180, 210, 255, ${Math.max(0, opacity * 0.08)})`;
          ctx.fill();
        }
      });

      // Shooting stars
      shootingRef.current = shootingRef.current.filter(s => {
        s.x += s.vx;
        s.y += s.vy;
        s.life++;

        const progress = s.life / s.maxLife;
        const alpha = progress < 0.3 ? progress / 0.3 : 1 - (progress - 0.3) / 0.7;

        const tailX = s.x - (s.vx / Math.hypot(s.vx, s.vy)) * s.length;
        const tailY = s.y - (s.vy / Math.hypot(s.vx, s.vy)) * s.length;

        const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
        grad.addColorStop(0, `rgba(200, 220, 255, 0)`);
        grad.addColorStop(0.7, `rgba(200, 220, 255, ${alpha * 0.4})`);
        grad.addColorStop(1, `rgba(255, 255, 255, ${alpha * 0.9})`);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Head glow
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.8})`;
        ctx.fill();

        return s.life < s.maxLife;
      });

      // Random shooting star spawn
      if (Math.random() < 0.008) {
        spawnShootingStar();
      }

      // Constellation lines between close stars (subtle)
      const closeStars = starsRef.current.filter(s => s.size > 1);
      for (let i = 0; i < closeStars.length; i++) {
        for (let j = i + 1; j < closeStars.length; j++) {
          const s1 = closeStars[i];
          const s2 = closeStars[j];
          const dist = Math.hypot(
            s1.x + mx * s1.size * 8 - (s2.x + mx * s2.size * 8),
            s1.y + my * s1.size * 8 - (s2.y + my * s2.size * 8)
          );
          if (dist < 80) {
            const lineAlpha = (1 - dist / 80) * 0.06;
            ctx.beginPath();
            ctx.moveTo(s1.x + mx * s1.size * 8, s1.y + my * s1.size * 8);
            ctx.lineTo(s2.x + mx * s2.size * 8, s2.y + my * s2.size * 8);
            ctx.strokeStyle = `rgba(56, 189, 248, ${lineAlpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    resize();
    draw();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const onMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    canvas.addEventListener('mousemove', onMouse);

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      canvas.removeEventListener('mousemove', onMouse);
    };
  }, [initScene]);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Space canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      {/* Radial glow overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_45%,rgba(14,165,233,0.06),transparent)]" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,transparent_40%,rgba(6,8,12,0.6)_100%)]" />

      <div className="relative z-10 max-w-8xl mx-auto px-6 text-center">
        {/* Badge */}
        

        {/* Name */}
        <h1 className="text-12xl md:text-7xl font-bold tracking-tight text-white mb-4 animate-fade-in-up">
          Debarpan Jha
        </h1>

        {/* Headline */}
        <p className="text-xl md:text-2xl font-medium text-gradient mb-4 animate-fade-in-up delay-100">
          Full Stack Engineer &nbsp;|&nbsp; AI Systems Builder
        </p>

        {/* Subheading */}
        <p className="max-w-2xl mx-auto text-base md:text-lg text-neutral-400 leading-relaxed mb-10 animate-fade-in-up delay-200">
          I build scalable backend systems, production-grade APIs, and AI-powered
          applications — from RAG pipelines to real-time platforms.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 animate-fade-in-up delay-300">
          <MagneticButton strength={0.2}>
            <button
              onClick={scrollToProjects}
              className="group px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-medium text-sm transition-all duration-200 shadow-lg shadow-sky-500/20 hover:shadow-sky-400/30"
            >
              View Projects
              <span className="inline-block ml-2 group-hover:translate-x-0.5 transition-transform duration-200">
                →
              </span>
            </button>
          </MagneticButton>
          <MagneticButton strength={0.2}>
            <button
              onClick={scrollToContact}
              className="px-6 py-3 rounded-xl border border-white/10 hover:border-white/20 text-neutral-300 hover:text-white font-medium text-sm transition-all duration-200 hover:bg-white/[0.04]"
            >
              Contact Me
            </button>
          </MagneticButton>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-5 animate-fade-in-up delay-400">
          <a
            href="https://github.com/Debarpan08"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-white transition-colors duration-200"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/debarpan-jha-6190511b9/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-white transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="mailto:jhadebarpan@gmail.com"
            className="text-neutral-500 hover:text-white transition-colors duration-200"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <ArrowDown size={16} className="text-neutral-600" />
      </div>

      
      
    </section>
  );
}
