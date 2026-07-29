import { ReactNode } from 'react';

interface GlassEffectProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'neon' | 'subtle';
  glow?: 'none' | 'primary' | 'secondary' | 'cyan' | 'green';
  border?: boolean;
}

export default function GlassEffect({ 
  children, 
  className = "",
  variant = 'default',
  glow = 'none',
  border = true
}: GlassEffectProps) {

  const variantStyles = {
    default: {
      background: 'rgba(15, 15, 20, 0.85)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)'
    },
    elevated: {
      background: 'rgba(20, 20, 28, 0.9)',
      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.5)'
    },
    neon: {
      background: 'rgba(15, 15, 20, 0.9)',
      boxShadow: '0 0 20px rgba(0, 255, 255, 0.1), 0 8px 32px rgba(0, 0, 0, 0.4)'
    },
    subtle: {
      background: 'rgba(20, 20, 28, 0.6)',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
    }
  };

  const glowStyles: Record<string, string> = {
    none: '',
    primary: ', 0 0 30px hsla(230, 100%, 60%, 0.3)',
    secondary: ', 0 0 30px hsla(270, 100%, 65%, 0.3)',
    cyan: ', 0 0 30px hsla(180, 100%, 50%, 0.3)',
    green: ', 0 0 30px hsla(150, 100%, 50%, 0.3)'
  };

  const borderClass = border ? 'border border-white/[0.08]' : '';
  const currentVariant = variantStyles[variant];

  const boxShadow = glow !== 'none' && glowStyles[glow]
    ? `${currentVariant.boxShadow}${glowStyles[glow]}`
    : currentVariant.boxShadow;

  return (
    <div
      className={`
        ${borderClass}
        relative overflow-hidden rounded-2xl
        ${className}
      `}
      style={{
        background: currentVariant.background,
        boxShadow: boxShadow,
      }}
    >
      <div 
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, 
            rgba(99, 102, 241, 0.05) 0%, 
            rgba(168, 85, 247, 0.03) 50%,
            rgba(0, 255, 255, 0.02) 100%
          )`
        }}
      />
      
      <div 
        className="absolute inset-x-0 top-0 h-px opacity-40 pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)'
        }}
      />
      
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
