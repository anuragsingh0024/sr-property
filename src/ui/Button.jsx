import React from 'react';

export default function Button({
  children,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  ...props
}) {
  const baseStyle = "relative inline-flex items-center justify-center font-sans font-semibold text-sm transition-all duration-300 rounded-full select-none outline-none focus:outline-none overflow-hidden group py-3 px-6 cursor-pointer";
  
  const variants = {
    primary: "bg-brand-red text-white hover:bg-brand-red-dark shadow-sm hover:shadow-md active:scale-95",
    secondary: "border border-brand-dark/85 text-brand-dark bg-transparent hover:bg-brand-dark hover:text-white active:scale-95",
    tertiary: "bg-brand-red-light text-brand-red hover:bg-brand-red/10 active:scale-95",
    plain: "text-brand-dark hover:text-brand-red p-0 py-0 px-0 rounded-none bg-transparent after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-brand-red after:transition-all after:duration-300 hover:after:w-full"
  };

  return (
    <button
      type={type}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </button>
  );
}
