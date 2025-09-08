import { useState } from 'react';
import { Code, Palette, User, Mail, Brain } from 'lucide-react';
import { CosmicBackground } from '@/components/CosmicBackground';
import { IslandZone } from '@/components/IslandZone';
import { AboutModal } from '@/components/AboutModal';

const Index = () => {
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);
  const [activeZone, setActiveZone] = useState<string | null>(null);
  const [showAbout, setShowAbout] = useState(false);

  const handleZoneClick = (zone: string) => {
    if (zone === 'about') {
      setShowAbout(true);
    } else {
      setActiveZone(activeZone === zone ? null : zone);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <CosmicBackground currentZone={hoveredZone} />
      
      {/* Central Island - AI & Software */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
        <IslandZone
          zone="ai-software"
          title="AI & Software"
          isActive={activeZone === 'ai-software'}
          onClick={() => handleZoneClick('ai-software')}
          onHover={setHoveredZone}
          className="w-48 h-48"
        >
          <Brain className="w-16 h-16 text-red-400" />
        </IslandZone>
      </div>

      {/* Satellite Islands */}
      {/* Web Development - Top Left */}
      <div className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2 z-10">
        <IslandZone
          zone="web-dev"
          title="Web Development"
          isActive={activeZone === 'web-dev'}
          onClick={() => handleZoneClick('web-dev')}
          onHover={setHoveredZone}
          className="w-36 h-36"
        >
          <Code className="w-12 h-12 text-blue-400" />
        </IslandZone>
      </div>

      {/* Design & Illustration - Top Right */}
      <div className="absolute top-1/4 right-1/4 transform translate-x-1/2 -translate-y-1/2 z-10">
        <IslandZone
          zone="design"
          title="Design & Illustration"
          isActive={activeZone === 'design'}
          onClick={() => handleZoneClick('design')}
          onHover={setHoveredZone}
          className="w-36 h-36"
        >
          <Palette className="w-12 h-12 text-purple-400" />
        </IslandZone>
      </div>

      {/* About Me - Bottom Left */}
      <div className="absolute bottom-1/4 left-1/4 transform -translate-x-1/2 translate-y-1/2 z-10">
        <IslandZone
          zone="about"
          title="About Me"
          isActive={activeZone === 'about'}
          onClick={() => handleZoneClick('about')}
          onHover={setHoveredZone}
          className="w-36 h-36"
        >
          <User className="w-12 h-12 text-cyan-400" />
        </IslandZone>
      </div>

      {/* Contact - Bottom Right */}
      <div className="absolute bottom-1/4 right-1/4 transform translate-x-1/2 translate-y-1/2 z-10">
        <IslandZone
          zone="contact"
          title="Contact"
          isActive={activeZone === 'contact'}
          onClick={() => handleZoneClick('contact')}
          onHover={setHoveredZone}
          className="w-36 h-36"
        >
          <Mail className="w-12 h-12 text-orange-400" />
        </IslandZone>
      </div>

      {/* Navigation Title */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-20">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-center">
          Sahil Desai
        </h1>
        <p className="text-center text-muted-foreground mt-2">Computer Engineering Student & Tech Explorer</p>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 text-center">
        <p className="text-sm text-muted-foreground">
          Hover over the islands to experience reality-shatter effects
        </p>
      </div>

      <AboutModal isOpen={showAbout} onClose={() => setShowAbout(false)} />
    </div>
  );
};

export default Index;
