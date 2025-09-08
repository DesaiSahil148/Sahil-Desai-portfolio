import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal = ({ isOpen, onClose }: AboutModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="relative max-w-2xl mx-4 p-8 bg-gradient-to-br from-background/90 to-background/70 backdrop-blur-md border border-primary/30 rounded-3xl shadow-2xl">
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute top-4 right-4 hover:bg-primary/20"
        >
          <X className="h-6 w-6" />
        </Button>
        
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
            About Sahil Desai
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </div>
        
        <div className="space-y-4 text-foreground/90 leading-relaxed">
          <p>
            I'm <span className="text-primary font-semibold">Sahil Desai</span>, a passionate Computer Engineering student currently in my 3rd year at Ganpat University, with a diploma background in Computer Engineering. I enjoy exploring technology in both academics and practice — from Python programming, software engineering, and data analysis to AI, cybersecurity, and algorithms.
          </p>
          
          <p>
            Alongside my studies, I've also completed a <span className="text-accent font-semibold">Data Analytics job simulation with Deloitte</span>, which strengthened my problem-solving and analytical skills.
          </p>
          
          <p>
            Outside academics, I'm a curious learner who enjoys blending creativity with logic — whether it's building projects, learning about AI ethics, or experimenting with unique design ideas. My goal is to grow as a skilled engineer and explore opportunities in <span className="text-primary font-semibold">software development, data analytics, and emerging tech</span>, while continuously upgrading my knowledge.
          </p>
        </div>
        
        <div className="mt-8 flex justify-center">
          <Button
            onClick={onClose}
            className="bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:scale-105"
          >
            Continue Exploring
          </Button>
        </div>
      </div>
    </div>
  );
};
