import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface IslandZoneProps {
  children: ReactNode;
  zone: string;
  title: string;
  isActive: boolean;
  onClick: () => void;
  onHover: (zone: string | null) => void;
  className?: string;
}

export const IslandZone = ({ 
  children, 
  zone, 
  title, 
  isActive, 
  onClick, 
  onHover, 
  className 
}: IslandZoneProps) => {
  const getZoneColors = (zone: string) => {
    switch (zone) {
      case 'web-dev':
        return 'hover:shadow-[0_0_30px_rgba(0,150,255,0.6)] border-blue-500/30';
      case 'design':
        return 'hover:shadow-[0_0_30px_rgba(100,0,200,0.6)] border-purple-500/30';
      case 'about':
        return 'hover:shadow-[0_0_30px_rgba(0,255,200,0.6)] border-cyan-500/30';
      case 'contact':
        return 'hover:shadow-[0_0_30px_rgba(255,150,0,0.6)] border-orange-500/30';
      case 'ai-software':
        return 'hover:shadow-[0_0_30px_rgba(255,0,100,0.6)] border-red-500/30';
      default:
        return 'hover:shadow-[0_0_30px_rgba(100,50,200,0.6)] border-primary/30';
    }
  };

  return (
    <div
      className={cn(
        "relative group cursor-pointer transition-all duration-500 ease-out",
        "bg-gradient-to-br from-background/10 to-background/5",
        "backdrop-blur-md border border-border/20 rounded-2xl",
        "hover:scale-110 hover:rotate-1 hover:-translate-y-2",
        "transform-gpu perspective-1000",
        getZoneColors(zone),
        isActive && "scale-110 -translate-y-2",
        className
      )}
      onClick={onClick}
      onMouseEnter={() => onHover(zone)}
      onMouseLeave={() => onHover(null)}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative p-6 text-center">
        <div className="mb-4 flex justify-center">
          {children}
        </div>
        
        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 bg-gradient-to-br from-primary to-accent" />
      </div>
      
      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className={cn(
              "absolute w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-60",
              "animate-pulse transition-opacity duration-300"
            )}
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 3) * 20}%`,
              animationDelay: `${i * 0.2}s`
            }}
          />
        ))}
      </div>
    </div>
  );
};
