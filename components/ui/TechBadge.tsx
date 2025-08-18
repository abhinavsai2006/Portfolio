"use client";

interface TechBadgeProps {
  name: string;
  className?: string;
  style?: React.CSSProperties;
}

const TechBadge: React.FC<TechBadgeProps> = ({ name, className = "", style }) => {
  return (
    <div
      className={`
        px-4 py-2 rounded-full 
        glass-card
        animate-pulse-slow
        hover-lift
        hover-glow
        text-primary-800 dark:text-primary-200
        font-semibold text-sm 
        ${className}
      `}
      style={style}
    >
      <div className="shimmer absolute inset-0"></div>
      <span className="relative z-10">{name}</span>
    </div>
  );
};

export default TechBadge;