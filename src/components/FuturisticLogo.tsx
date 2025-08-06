import React from 'react';

interface FuturisticLogoProps {
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

const FuturisticLogo: React.FC<FuturisticLogoProps> = ({ size = 'medium', className = '' }) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-16 h-16'
  };

  return (
    <div className={`${sizeClasses[size]} ${className} relative`}>
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Gradient definitions */}
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00bfa5" />
            <stop offset="50%" stopColor="#009e8f" />
            <stop offset="100%" stopColor="#b2dfdb" />
          </linearGradient>
          <linearGradient id="innerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b2dfdb" />
            <stop offset="100%" stopColor="#00bfa5" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Outer hexagon */}
        <polygon
          points="50,5 85,25 85,65 50,85 15,65 15,25"
          fill="url(#logoGradient)"
          stroke="#00bfa5"
          strokeWidth="2"
          filter="url(#glow)"
          className="animate-pulse"
        />
        
        {/* Inner geometric pattern */}
        <polygon
          points="50,20 70,35 70,55 50,70 30,55 30,35"
          fill="url(#innerGradient)"
          opacity="0.8"
        />
        
        {/* Central AI core */}
        <circle
          cx="50"
          cy="45"
          r="12"
          fill="#0f1e1d"
          stroke="#00bfa5"
          strokeWidth="2"
        />
        
        {/* AI neural connections */}
        <g stroke="#00bfa5" strokeWidth="1.5" opacity="0.7">
          <line x1="50" y1="33" x2="50" y2="20" />
          <line x1="62" y1="45" x2="70" y2="45" />
          <line x1="38" y1="45" x2="30" y2="45" />
          <line x1="56" y1="51" x2="65" y2="60" />
          <line x1="44" y1="51" x2="35" y2="60" />
        </g>
        
        {/* Central dots representing AI nodes */}
        <circle cx="45" cy="40" r="2" fill="#00bfa5" />
        <circle cx="55" cy="40" r="2" fill="#00bfa5" />
        <circle cx="50" cy="50" r="2" fill="#b2dfdb" />
        
        {/* Floating particles around logo */}
        <circle cx="25" cy="20" r="1.5" fill="#00bfa5" opacity="0.6" className="animate-ping" />
        <circle cx="75" cy="30" r="1" fill="#b2dfdb" opacity="0.8" className="animate-pulse" />
        <circle cx="80" cy="70" r="1.5" fill="#009e8f" opacity="0.7" className="animate-ping" />
        <circle cx="20" cy="75" r="1" fill="#00bfa5" opacity="0.6" className="animate-pulse" />
      </svg>
    </div>
  );
};

export default FuturisticLogo;