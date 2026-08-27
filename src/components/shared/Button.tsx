import Link from 'next/link';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'whatsapp';
type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  disabled?: boolean;
  fullWidth?: boolean;
}

interface ButtonAsButton extends ButtonBaseProps {
  href?: undefined;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

interface ButtonAsLink extends ButtonBaseProps {
  href: string;
  external?: boolean;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-accent-500 text-white hover:bg-accent-600 active:bg-accent-700 shadow-lg shadow-accent-500/20 hover:shadow-accent-500/30',
  secondary:
    'bg-dark-900 text-white hover:bg-dark-800 active:bg-dark-700',
  outline:
    'border-2 border-dark-900 text-dark-900 hover:bg-dark-900 hover:text-white active:bg-dark-800 bg-transparent',
  ghost:
    'text-dark-900 hover:bg-dark-100 active:bg-dark-200 bg-transparent',
  whatsapp:
    'bg-[#25D366] text-white hover:bg-[#128C7E] active:bg-[#075E54] shadow-lg shadow-green-500/20',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm font-medium gap-2',
  md: 'px-6 py-3 text-sm font-semibold gap-2',
  lg: 'px-8 py-4 text-base font-semibold gap-2.5',
  xl: 'px-10 py-5 text-lg font-semibold gap-3',
};

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    leftIcon,
    rightIcon,
    disabled = false,
    fullWidth = false,
  } = props;

  const baseClasses = cn(
    'inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 ease-out',
    'focus:outline-none focus:ring-2 focus:ring-accent-500 focus:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none',
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && 'w-full',
    className
  );

  const content = (
    <>
      {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
    </>
  );

  if ('href' in props && props.href) {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClasses}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={props.href} className={baseClasses}>
        {content}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button
      type={buttonProps.type || 'button'}
      onClick={buttonProps.onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {content}
    </button>
  );
}
