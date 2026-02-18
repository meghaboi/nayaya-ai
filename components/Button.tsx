import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  icon,
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-stone-400 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-ink text-white hover:bg-stone-800 shadow-sm",
    secondary: "bg-white text-ink border border-stone-300 hover:bg-stone-50 shadow-sm",
    ghost: "text-stone-600 hover:text-ink hover:bg-stone-100"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      {...props}
    >
      {icon && <span className="opacity-70">{icon}</span>}
      {children}
    </button>
  );
};

export default Button;
