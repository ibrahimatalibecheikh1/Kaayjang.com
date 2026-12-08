import React from 'react';

interface AppIconProps {
  className?: string;
  size?: number;
}

export const AppIcon: React.FC<AppIconProps> = ({ className = 'w-6 h-6', size }) => {
  const style = size ? { width: `${size}px`, height: `${size}px` } : undefined;

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full overflow-hidden bg-white border border-slate-200 dark:border-slate-700 shrink-0 ${className}`}
      style={style}
    >
      <img
        src="/assets/aistudio/Screenshot_2026_1208_011921_f6dacd1b.png"
        alt="Logo Kaay Jang"
        className="w-full h-full object-cover object-center scale-[1.09]"
        loading="eager"
        decoding="async"
      />
    </span>
  );
};
