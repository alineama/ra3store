import { useEffect, useRef } from 'react';

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  orbitRadius: number;
  angle: number;
  speed: number;
  alpha: number;
  pulse: number;
};

export default function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    let dpr = window.devicePixelRatio || 1;

    const resize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    // Central "sun" position — slightly off-center for organic feel
    const centerX = () => width * 0.5;
    const centerY = () => height * 0.45;

    // Create orbital particles (electrons/planets)
    const particleCount = Math.min(28, Math.floor((width * height) / 28000));
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      const orbitRadius = 60 + Math.random() * Math.min(width, height) * 0.38;
      const angle = Math.random() * Math.PI * 2;
      const speed = (0.0003 + Math.random() * 0.0008) * (Math.random() > 0.5 ? 1 : -1);
      const radius = 1 + Math.random() * 2.5;
      particles.push({
        x: centerX() + Math.cos(angle) * orbitRadius,
        y: centerY() + Math.sin(angle) * orbitRadius,
        vx: 0,
        vy: 0,
        radius,
        orbitRadius,
        angle,
        speed,
        alpha: 0.15 + Math.random() * 0.35,
        pulse: Math.random() * Math.PI * 2,
      });
    }

    // Static distant stars
    const stars: { x: number; y: number; radius: number; twinkle: number; alpha: number }[] = [];
    const starCount = Math.min(60, Math.floor((width * height) / 14000));
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.2,
        twinkle: Math.random() * Math.PI * 2,
        alpha: 0.1 + Math.random() * 0.3,
      });
    }

    let frame = 0;
    let animationId: number;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      frame++;

      // Draw faint orbit rings
      const orbits = [0.12, 0.22, 0.32, 0.42];
      orbits.forEach((ratio, idx) => {
        const r = Math.min(width, height) * ratio;
        ctx.beginPath();
        ctx.arc(centerX(), centerY(), r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(212, 175, 55, ${0.025 - idx * 0.004})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Draw central glow
      const glowRadius = 40 + Math.sin(frame * 0.01) * 8;
      const gradient = ctx.createRadialGradient(centerX(), centerY(), 0, centerX(), centerY(), glowRadius);
      gradient.addColorStop(0, 'rgba(212, 175, 55, 0.06)');
      gradient.addColorStop(1, 'rgba(212, 175, 55, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX(), centerY(), glowRadius, 0, Math.PI * 2);
      ctx.fill();

      // Draw stars with twinkle
      stars.forEach((star) => {
        const twinkleAlpha = star.alpha * (0.5 + Math.sin(frame * 0.02 + star.twinkle) * 0.5);
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 248, 231, ${twinkleAlpha})`;
        ctx.fill();
      });

      // Draw particles (electrons)
      particles.forEach((p, idx) => {
        // Orbital motion
        p.angle += p.speed;
        const baseX = centerX() + Math.cos(p.angle) * p.orbitRadius;
        const baseY = centerY() + Math.sin(p.angle) * p.orbitRadius;

        // Mouse repulsion — very subtle
        const dx = baseX - mouseRef.current.x;
        const dy = baseY - mouseRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const repel = dist < 120 ? (120 - dist) / 120 * 8 : 0;
        const angle = Math.atan2(dy, dx);

        p.x = baseX + Math.cos(angle) * repel;
        p.y = baseY + Math.sin(angle) * repel;

        // Pulse alpha
        const pulseAlpha = p.alpha * (0.6 + Math.sin(frame * 0.015 + p.pulse) * 0.4);

        // Glow
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 4);
        glow.addColorStop(0, `rgba(212, 175, 55, ${pulseAlpha * 0.5})`);
        glow.addColorStop(1, 'rgba(212, 175, 55, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 4, 0, Math.PI * 2);
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 248, 231, ${pulseAlpha})`;
        ctx.fill();

        // Draw faint connections to nearby particles
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const ddx = p.x - p2.x;
          const ddy = p.y - p2.y;
          const dd = Math.sqrt(ddx * ddx + ddy * ddy);
          if (dd < 100) {
            const lineAlpha = (1 - dd / 100) * 0.04;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(212, 175, 55, ${lineAlpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };
    window.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0, opacity: 0.5 }}
      aria-hidden="true"
    />
  );
}
