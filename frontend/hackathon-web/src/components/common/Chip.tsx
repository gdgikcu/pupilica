// Seçilebilir Chip Bileşeni - sağlık uygulaması için
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const chipVariants = cva(
  'inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-150 ease-out focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 select-none cursor-pointer min-h-[32px]',
  {
    variants: {
      variant: {
        default: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
        accent: 'bg-accent text-accent-foreground hover:bg-accent/90',
        outline: 'border border-border bg-transparent hover:bg-secondary/50',
        selected: 'bg-primary text-primary-foreground shadow-sm',
      },
      size: {
        sm: 'px-2 py-1 text-xs min-h-[28px]',
        default: 'px-3 py-1.5 text-xs min-h-[32px]',
        lg: 'px-4 py-2 text-sm min-h-[36px]',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ChipProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof chipVariants> {
  pressed?: boolean;
  children: React.ReactNode;
}

export function Chip({
  className,
  variant,
  size,
  pressed = false,
  children,
  ...props
}: ChipProps) {
  return (
    <button
      className={cn(
        chipVariants({ variant: pressed ? 'selected' : variant, size }),
        className
      )}
      aria-pressed={pressed}
      {...props}
    >
      {children}
    </button>
  );
}