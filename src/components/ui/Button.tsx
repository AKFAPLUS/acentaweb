import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'secondary' | 'primary-outline';
  children: React.ReactNode;
}

export default function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const baseStyles = `
    relative px-6 py-2.5 rounded-lg font-semibold text-sm
    transition-all duration-500
    transform hover:-translate-y-0.5 active:translate-y-0
    cursor-pointer
    overflow-hidden
  `;
  
  const variants = {
    primary: `
      bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500
      hover:bg-gradient-to-l
      text-white
      shadow-[0_0_15px_rgba(147,51,234,0.5)]
      hover:shadow-[0_0_25px_rgba(147,51,234,0.7)]
      before:absolute before:inset-0
      before:bg-gradient-to-r before:from-blue-600 before:via-purple-600 before:to-pink-600
      before:opacity-0 before:transition-opacity before:duration-500
      hover:before:opacity-100
      after:absolute after:inset-0
      after:bg-[length:400%_400%]
      after:bg-gradient-to-r after:from-transparent after:via-white/30 after:to-transparent
      after:translate-x-[-150%] hover:after:translate-x-[150%]
      after:transition-transform after:duration-1000
      after:blur-sm
      border border-purple-400/30
    `,
    'primary-outline': `
      bg-transparent
      border-2 border-transparent
      bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500
      [background-clip:padding-box,border-box] [background-origin:border-box]
      relative
      before:absolute before:inset-0
      before:bg-white
      before:rounded-[7px]
      before:-z-[1]
      hover:before:bg-gradient-to-r hover:before:from-purple-600 hover:before:via-pink-500 hover:before:to-orange-500
      hover:text-white
      transition-all duration-300
    `,
    secondary: `
      bg-white/10
      backdrop-blur-lg
      text-transparent bg-clip-text
      bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600
      hover:from-blue-500 hover:via-purple-500 hover:to-pink-500
      shadow-[inset_0_0_0_2px_rgba(147,51,234,0.5)]
      hover:shadow-[inset_0_0_0_2px_rgba(147,51,234,0.8),0_0_20px_rgba(147,51,234,0.3)]
      before:absolute before:inset-0 before:rounded-lg
      before:bg-gradient-to-r before:from-blue-100/10 before:via-purple-100/10 before:to-pink-100/10
      before:opacity-0 before:transition-opacity before:duration-500
      hover:before:opacity-100
      after:absolute after:inset-0 after:-z-10 after:rounded-lg
      after:bg-gradient-to-r after:from-blue-500/20 after:via-purple-500/20 after:to-pink-500/20
      after:opacity-0 after:transition-all after:duration-500
      hover:after:opacity-100 hover:after:blur-xl
    `,
    outline: `
      bg-transparent
      text-white
      shadow-[inset_0_0_0_2px_rgba(255,255,255,0.5)]
      hover:shadow-[inset_0_0_0_2px_rgba(255,255,255,1),0_0_20px_rgba(255,255,255,0.3)]
      before:absolute before:inset-0 before:rounded-lg
      before:bg-gradient-to-r before:from-white/5 before:to-white/20
      before:opacity-0 before:transition-opacity before:duration-500
      hover:before:opacity-100
      after:absolute after:inset-0 after:-z-10 after:rounded-lg
      after:bg-gradient-to-r after:from-white/10 after:to-white/20
      after:opacity-0 after:blur-xl after:transition-opacity after:duration-500
      hover:after:opacity-100
      backdrop-blur-sm
    `
  };

  return (
    <button 
      className={`
        ${baseStyles}
        ${variants[variant]}
        ${className}
        group
      `}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center">
        <span className="relative inline-flex">
          {children}
        </span>
      </span>
    </button>
  );
}