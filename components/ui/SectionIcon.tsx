import React from "react";

interface IconProps {
  name: string;
  className?: string;
}

const icons: Record<string, React.ReactNode> = {
  web: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="10" strokeWidth="2" />
      <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" strokeWidth="2" />
    </svg>
  ),
  design: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="4" width="16" height="16" rx="4" strokeWidth="2" />
      <path d="M8 8l8 8M16 8l-8 8" strokeWidth="2" />
    </svg>
  ),
  mobile: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="7" y="2" width="10" height="20" rx="2" strokeWidth="2" />
      <circle cx="12" cy="18" r="1" />
    </svg>
  ),
  leadership: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="7" r="4" strokeWidth="2" />
      <path d="M6 21v-2a6 6 0 0112 0v2" strokeWidth="2" />
    </svg>
  ),
  email: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="5" width="18" height="14" rx="2" strokeWidth="2" />
      <path d="M3 7l9 6 9-6" strokeWidth="2" />
    </svg>
  ),
  discord: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="10" strokeWidth="2" />
      <path d="M8 15s1.5 1 4 1 4-1 4-1" strokeWidth="2" />
      <circle cx="9" cy="10" r="1" />
      <circle cx="15" cy="10" r="1" />
    </svg>
  ),
  linkedin: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
      <rect width="24" height="24" rx="4" fill="#0A66C2" />
      <path d="M6.94 8.5a1.06 1.06 0 1 1 0-2.12 1.06 1.06 0 0 1 0 2.12ZM7 10h2v6H7v-6Zm3.5 0h1.9v.82h.03c.26-.5.9-.98 1.85-.98 1.98 0 2.35 1.3 2.35 2.98V16h-2v-2.5c0-.6-.01-1.37-.84-1.37-.84 0-.97.65-.97 1.32V16h-2v-6Z" fill="#fff" />
    </svg>
  ),
};

const SectionIcon: React.FC<IconProps> = ({ name, className }) => {
  return (
    <span className={className}>{icons[name] || null}</span>
  );
};

export default SectionIcon;
