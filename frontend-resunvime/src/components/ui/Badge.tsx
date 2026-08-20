import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'salud' | 'economia' | 'sociales' | 'ingenieria' | 'medicina' | 'default' | 'neutral';
  size?: 'sm' | 'md';
  className?: string;
}

export default function Badge({
  children,
  variant = 'default',
  size = 'sm',
  className = ''
}: BadgeProps) {
  const variantStyles = {
    salud: 'bg-sky-50 text-sky-700 border-sky-200/80',
    economia: 'bg-orange-50 text-orange-700 border-orange-200/80',
    sociales: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200/80',
    ingenieria: 'bg-purple-50 text-purple-700 border-purple-200/80',
    medicina: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    default: 'bg-gray-100 text-gray-700 border-gray-200',
    neutral: 'bg-white/80 text-gray-800 border-gray-200 backdrop-blur-sm'
  };

  const sizeStyles = {
    sm: 'text-xs px-2.5 py-1',
    md: 'text-sm px-3 py-1.5'
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold rounded-full border shadow-2xs transition-colors ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </span>
  );
}
