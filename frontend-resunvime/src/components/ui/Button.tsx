import React from 'react';
import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'salud' | 'economia' | 'ingenieria';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  className?: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  children,
  icon,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 cursor-pointer active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-1.5 gap-1.5',
    md: 'text-sm px-5 py-2.5 gap-2',
    lg: 'text-base px-6 py-3.5 gap-2.5'
  };

  const variantStyles = {
    primary: 'bg-unvime-dark text-white hover:bg-gray-800 shadow-md hover:shadow-lg',
    secondary: 'bg-unvime-economia hover:bg-orange-600 text-white shadow-md hover:shadow-lg',
    outline: 'border-2 border-gray-200 hover:border-gray-400 bg-transparent text-gray-700 hover:bg-gray-50',
    ghost: 'bg-transparent text-gray-700 hover:bg-gray-100',
    salud: 'bg-unvime-salud hover:bg-sky-600 text-white shadow-md hover:shadow-lg',
    economia: 'bg-unvime-economia hover:bg-orange-600 text-white shadow-md hover:shadow-lg',
    ingenieria: 'bg-unvime-ingenieria hover:bg-purple-800 text-white shadow-md hover:shadow-lg'
  };

  const combinedStyles = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedStyles}>
        {icon && <span>{icon}</span>}
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedStyles} {...props}>
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
}
