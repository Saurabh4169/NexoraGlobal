import React from 'react';
import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-[#625BFF] hover:bg-[#5048E5] text-white shadow-sm shadow-[#625BFF]/25 hover:shadow-md hover:shadow-[#625BFF]/30',
  secondary:
    'bg-white hover:bg-[#F7F9FC] text-[#172033] border border-[#E7EBF2] hover:border-[#CFD8E6] shadow-xs',
  navy:
    'bg-[#101B2D] hover:bg-[#182740] text-white shadow-sm',
  ghost:
    'bg-transparent hover:bg-[#101B2D]/5 text-[#172033]',
  white:
    'bg-white hover:bg-[#F7F9FC] text-[#101B2D] shadow-sm',
  outlineLight:
    'bg-white/10 hover:bg-white/15 text-white border border-white/25 backdrop-blur-sm',
};

const SIZES = {
  sm: 'px-3.5 py-2 text-sm rounded-lg',
  md: 'px-5 py-2.5 text-sm rounded-xl',
  lg: 'px-6 py-3.5 text-base rounded-xl',
};

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  onClick,
  ...rest
}) {
  const classes = `inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#625BFF]/40 active:scale-[0.98] whitespace-nowrap ${
    VARIANTS[variant] || VARIANTS.primary
  } ${SIZES[size] || SIZES.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {children}
    </button>
  );
}
