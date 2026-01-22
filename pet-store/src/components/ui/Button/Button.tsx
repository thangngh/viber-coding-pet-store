import { ButtonHTMLAttributes, ReactNode } from 'react';

const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-[12px] cursor-pointer transition-all duration-200 border-2 border-transparent relative overflow-hidden';

const variants: Record<string, string> = {
    primary:
        'bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-[0_4px_14px_rgba(99,102,241,0.25)] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(99,102,241,0.35)] active:translate-y-0',
    secondary:
        'bg-gradient-to-br from-slate-100 to-slate-200 text-slate-800 hover:from-slate-200 hover:to-slate-300',
    outline: 'bg-transparent border-indigo-500 text-indigo-500 hover:bg-indigo-50',
    ghost: 'bg-transparent text-slate-500 hover:bg-slate-100',
    danger:
        'bg-gradient-to-br from-red-500 to-red-600 text-white shadow-[0_4px_14px_rgba(239,68,68,0.25)] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(239,68,68,0.35)]',
};

const sizes: Record<string, string> = {
    sm: 'py-2 px-4 text-sm',
    md: 'py-3 px-6 text-base',
    lg: 'py-4 px-8 text-lg',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    fullWidth?: boolean;
    children: ReactNode;
}

export function Button({
    variant = 'primary',
    size = 'md',
    isLoading = false,
    fullWidth = false,
    disabled,
    children,
    className = '',
    ...props
}: ButtonProps) {
        const variantClass = variants[variant] ?? variants.primary;
        const sizeClass = sizes[size] ?? sizes.md;
        const widthClass = fullWidth ? 'w-full' : '';
        const loadingClass = isLoading ? 'pointer-events-none' : '';
        const disabledClass = disabled ? 'opacity-60 cursor-not-allowed' : '';

        const classes = [base, variantClass, sizeClass, widthClass, loadingClass, disabledClass, className]
            .filter(Boolean)
            .join(' ');

        const spinnerColor = variant === 'secondary' || variant === 'ghost' || variant === 'outline' ? 'border-slate-400 border-t-slate-600' : 'border-white border-t-white';

        return (
            <button className={classes} disabled={disabled || isLoading} {...props}>
                {isLoading && <span className={`w-4 h-4 ${spinnerColor} border-2 rounded-full animate-spin absolute left-4`} />}
                <span className={isLoading ? 'invisible' : ''}>{children}</span>
            </button>
        );
}
