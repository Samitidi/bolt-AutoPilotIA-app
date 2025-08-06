import React from 'react';

interface GlowingOrbProps {
  size?: 'small' | 'medium' | 'large';
  color?: 'primary' | 'secondary' | 'accent';
  className?: string;
}

const GlowingOrb: React.FC<GlowingOrbProps> = ({ 
  size = 'medium', 
  color = 'accent',
  className = '' 
}) => {
  const sizeClasses = {
    small: 'w-32 h-32',
    medium: 'w-64 h-64',
    large: 'w-96 h-96'
  };

  const colorClasses = {
    primary: 'from-primary via-primary-dark to-transparent',
    secondary: 'from-secondary via-accent to-transparent',
    accent: 'from-accent via-secondary to-transparent'
  };

  return (
    <div className={`absolute ${sizeClasses[size]} ${className}`}>
      <div 
        className={`w-full h-full rounded-full bg-gradient-radial ${colorClasses[color]} opacity-20 blur-3xl animate-pulse`}
        style={{
          animation: 'float 6s ease-in-out infinite, pulse 4s ease-in-out infinite'
        }}
      />
    </div>
  );
};

export default GlowingOrb;