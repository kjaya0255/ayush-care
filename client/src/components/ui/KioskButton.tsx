import { FC, ButtonHTMLAttributes } from 'react';
import { clsx } from 'clsx';

type Variant = 'primary' | 'secondary' | 'danger' | 'success' | 'ghost' | 'emergency';
type Size = 'sm' | 'md' | 'lg' | 'xl';

interface KioskButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

const variantStyles: Record<Variant, string> = {
  primary:
    'bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white border-2 border-orange-600',
  secondary:
    'bg-white hover:bg-gray-50 active:bg-gray-100 text-gray-900 border-2 border-gray-300',
  danger:
    'bg-red-600 hover:bg-red-700 active:bg-red-800 text-white border-2 border-red-700',
  success:
    'bg-green-600 hover:bg-green-700 active:bg-green-800 text-white border-2 border-green-700',
  ghost:
    'bg-transparent hover:bg-gray-100 active:bg-gray-200 text-gray-700 border-2 border-transparent',
  emergency:
    'bg-red-700 hover:bg-red-800 text-white border-4 border-red-900 animate-pulse',
};

const sizeStyles: Record<Size, string> = {
  sm: 'px-4 py-2 text-base min-h-[48px]',
  md: 'px-6 py-3 text-lg min-h-[56px]',
  lg: 'px-8 py-4 text-xl min-h-[64px]',
  xl: 'px-10 py-5 text-2xl min-h-[72px]',
};

const KioskButton: FC<KioskButtonProps> = ({
  variant = 'primary',
  size = 'lg',
  fullWidth = false,
  loading = false,
  icon,
  iconPosition = 'left',
  children,
  className,
  disabled,
  ...props
}) => {
  return (
    <button
      className={clsx(
        'rounded-xl font-semibold transition-all duration-150 shadow-md',
        'focus-visible:outline focus-visible:outline-3 focus-visible:outline-orange-400',
        'active:scale-95 select-none',
        variantStyles[variant],
        sizeStyles[size],
        fullWidth && 'w-full',
        (disabled || loading) && 'opacity-50 cursor-not-allowed active:scale-100',
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      <span className="flex items-center justify-center gap-3">
        {loading ? (
          <>
            <Spinner />
            <span>Loading...</span>
          </>
        ) : (
          <>
            {icon && iconPosition === 'left' && icon}
            {children}
            {icon && iconPosition === 'right' && icon}
          </>
        )}
      </span>
    </button>
  );
};

const Spinner: FC = () => (
  <svg
    className="animate-spin h-5 w-5 text-current"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
    />
  </svg>
);

export default KioskButton;
