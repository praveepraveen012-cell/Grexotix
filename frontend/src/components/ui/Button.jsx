import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-[#D9383A] text-white hover:bg-[#BD2D2F] shadow-sm border border-transparent',
  yellow:
    'bg-[#F2C230] text-[#08162E] hover:bg-[#DCAD1E] shadow-sm border border-transparent',
  purple:
    'bg-[#142D57] text-white border border-[#2D5087] hover:bg-[#1C3C70] hover:border-[#F2C230] shadow-sm',
  navy:
    'bg-[#142D57] text-white hover:bg-[#1C3C70] shadow-sm border border-[#2D5087]',
  white:
    'bg-white text-[#08162E] hover:bg-[#EEF3FA] shadow-sm border border-transparent',
  outline:
    'bg-transparent text-white border border-white/30 hover:border-[#F2C230] hover:text-[#F2C230] hover:bg-white/5',
  outlineLight:
    'bg-transparent text-white border border-white/30 hover:border-[#F2C230] hover:text-[#F2C230] hover:bg-white/5',
  ghost:
    'bg-transparent text-white hover:bg-white/8 border border-transparent',
};

const SIZES = {
  sm: 'px-4 py-2 text-[14.5px] sm:text-[15px]',
  md: 'px-5 py-3 text-[15px] sm:text-[16px]',
  lg: 'px-6 py-3.5 text-[15.5px] sm:text-[17px]',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  children,
  type = 'button',
  ...props
}) {
  const classes = [
    'gx-btn-hover inline-flex items-center justify-center gap-2 rounded-lg font-heading font-semibold leading-none whitespace-nowrap cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C230]',
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    className,
  ].join(' ');

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
