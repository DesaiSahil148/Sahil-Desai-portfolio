import { useEffect, useRef } from 'react';

interface CosmicBackgroundProps {
  currentZone: string | null;
}

export const CosmicBackground = ({ currentZone }: CosmicBackgroundProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Animation variables
    let time = 0;
    const stars: { x: number; y: number; size: number; speed: number }[] = [];
    
    // Initialize stars
    for (let i = 0; i < 200; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2,
        speed: Math.random() * 0.5 + 0.1
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.02;

      // Background gradient based on current zone
      const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width / 2
      );

      switch (currentZone) {
        case 'web-dev':
          gradient.addColorStop(0, 'rgba(0, 150, 255, 0.3)');
          gradient.addColorStop(0.5, 'rgba(0, 50, 150, 0.2)');
          gradient.addColorStop(1, 'rgba(0, 0, 50, 0.9)');
          break;
        case 'design':
          gradient.addColorStop(0, 'rgba(100, 0, 200, 0.3)');
          gradient.addColorStop(0.5, 'rgba(50, 0, 100, 0.2)');
          gradient.addColorStop(1, 'rgba(20, 0, 40, 0.9)');
          break;
        case 'about':
          gradient.addColorStop(0, 'rgba(0, 255, 200, 0.3)');
          gradient.addColorStop(0.5, 'rgba(0, 150, 150, 0.2)');
          gradient.addColorStop(1, 'rgba(0, 50, 50, 0.9)');
          break;
        case 'contact':
          gradient.addColorStop(0, 'rgba(255, 150, 0, 0.3)');
          gradient.addColorStop(0.5, 'rgba(200, 100, 0, 0.2)');
          gradient.addColorStop(1, 'rgba(100, 50, 0, 0.9)');
          break;
        case 'ai-software':
          gradient.addColorStop(0, 'rgba(255, 0, 100, 0.4)');
          gradient.addColorStop(0.5, 'rgba(150, 0, 50, 0.3)');
          gradient.addColorStop(1, 'rgba(50, 0, 20, 0.9)');
          break;
        default:
          gradient.addColorStop(0, 'rgba(100, 50, 200, 0.2)');
          gradient.addColorStop(0.5, 'rgba(50, 20, 100, 0.1)');
          gradient.addColorStop(1, 'rgba(10, 5, 30, 0.9)');
      }

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw stars
      stars.forEach((star, index) => {
        star.y += star.speed;
        if (star.y > canvas.height) {
          star.y = -10;
          star.x = Math.random() * canvas.width;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${0.3 + Math.sin(time + index) * 0.2})`;
        ctx.fill();
      });

      // Add zone-specific effects
      if (currentZone) {
        drawZoneEffect(ctx, canvas, time, currentZone);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [currentZone]);

  const drawZoneEffect = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, time: number, zone: string) => {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    switch (zone) {
      case 'web-dev':
        // Blue speed lines
        for (let i = 0; i < 50; i++) {
          const angle = (i / 50) * Math.PI * 2;
          const length = 200 + Math.sin(time * 5) * 50;
          const x1 = centerX + Math.cos(angle) * 100;
          const y1 = centerY + Math.sin(angle) * 100;
          const x2 = centerX + Math.cos(angle) * length;
          const y2 = centerY + Math.sin(angle) * length;
          
          ctx.strokeStyle = `rgba(0, 150, 255, ${0.5 + Math.sin(time * 3) * 0.3})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
        break;
      
      case 'design':
        // Glitch effect
        for (let i = 0; i < 20; i++) {
          const x = Math.random() * canvas.width;
          const y = Math.random() * canvas.height;
          const width = Math.random() * 100 + 20;
          const height = Math.random() * 10 + 2;
          
          ctx.fillStyle = `rgba(100, 0, 200, ${Math.random() * 0.5})`;
          ctx.fillRect(x, y, width, height);
        }
        break;
      
      case 'about':
        // Cyan energy burst
        for (let i = 0; i < 30; i++) {
          const radius = 50 + i * 20 + Math.sin(time * 4) * 30;
          ctx.strokeStyle = `rgba(0, 255, 200, ${(30 - i) / 30 * 0.5})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
          ctx.stroke();
        }
        break;
      
      case 'contact':
        // Orange reality shatter
        for (let i = 0; i < 15; i++) {
          const angle = Math.random() * Math.PI * 2;
          const distance = Math.random() * 300 + 100;
          const x = centerX + Math.cos(angle) * distance;
          const y = centerY + Math.sin(angle) * distance;
          
          ctx.fillStyle = `rgba(255, 150, 0, ${Math.random() * 0.7})`;
          ctx.beginPath();
          ctx.arc(x, y, Math.random() * 10 + 5, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      
      case 'ai-software':
        // Red energy glitch
        const segments = 12;
        for (let i = 0; i < segments; i++) {
          const angle = (i / segments) * Math.PI * 2 + time * 2;
          const radius = 150 + Math.sin(time * 6 + i) * 100;
          const x = centerX + Math.cos(angle) * radius;
          const y = centerY + Math.sin(angle) * radius;
          
          ctx.fillStyle = `rgba(255, 0, 100, ${0.6 + Math.sin(time * 4) * 0.4})`;
          ctx.beginPath();
          ctx.arc(x, y, 15, 0, Math.PI * 2);
          ctx.fill();
          
          // Lightning effect
          ctx.strokeStyle = `rgba(255, 50, 150, ${Math.random() * 0.8})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(centerX, centerY);
          ctx.lineTo(x, y);
          ctx.stroke();
        }
        break;
    }
  };

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      style={{ background: 'radial-gradient(circle, rgba(20,10,40,1) 0%, rgba(5,2,15,1) 100%)' }}
    />
  );
};
