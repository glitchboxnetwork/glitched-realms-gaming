import React from 'react';
import mascotFront from '@/assets/mascot-front.png';

const MascotFloating = () => {
  return (
    <div className="fixed bottom-8 right-8 z-50 hidden lg:block">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-full blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
        <div className="relative bg-background/80 backdrop-blur-sm rounded-full p-3 border border-border/50 hover:scale-110 transition-transform duration-300 cursor-pointer">
          <img 
            src={mascotFront} 
            alt="GlitchBox Assistant" 
            className="w-12 h-12"
          />
        </div>
      </div>
    </div>
  );
};

export default MascotFloating;