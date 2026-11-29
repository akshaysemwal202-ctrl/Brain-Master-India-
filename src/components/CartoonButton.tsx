import React from 'react';
import { soundEngine } from '../utils/sound';

type ButtonVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'neutral';
type ButtonSize = 'sm' | 'md' | 'lg';

interface CartoonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  silent?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-[#FF8C24] hover:bg-[#FF9D3F] text-[#231B2E]',
  secondary: 'bg-[#3A86FF] hover:bg-[#5296FF] text-white',
  success: 'bg-[#2EC4B6] hover:bg-[#3FD3C5] text-[#231B2E]',
  warning: 'bg-[#FFD166] hover:bg-[#FFDC85] text-[#231B2E]',
  danger: 'bg-[#EF476F] hover:bg-[#F55C80] text-white',
  neutral: 'bg-white hover:bg-[#FFF9ED] text-[#231B2E]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] px-4 py-2 text-sm rounded-xl',
  md: 'min-h-[48px] px-5 py-2.5 text-base rounded-2xl',
  lg: 'min-h-[56px] px-7 py-3 text-lg rounded-2xl',
};

export const CartoonButton: React.FC<CartoonButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  silent = false,
  className = '',
  onClick,
  disabled,
  children,
  ...rest
}) => {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={(e) => {
        if (!silent && !disabled) {
          soundEngine.playTap();
        }
        onClick?.(e);
      }}
      className={`cartoon-btn inline-flex items-center justify-center gap-2 font-display font-bold tracking-tight whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD166] disabled:opacity-50 disabled:cursor-not-allowed ${
        VARIANT_CLASSES[variant]
      } ${SIZE_CLASSES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};
