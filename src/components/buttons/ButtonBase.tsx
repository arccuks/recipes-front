import { ReactNode } from "react";
import { getTooltipProps, TooltipInput } from "../../utils/Tooltip";

// Button variants for different use cases
export type ButtonVariant =
    | "primary"
    | "secondary"
    | "outline"
    | "ghost"
    | "danger"
    | "dark";
export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface IButtonBase extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    tooltip?: TooltipInput;
    children?: ReactNode;
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    fullWidth?: boolean;
}

// Utility functions for button styling
const getVariantStyles = (variant: ButtonVariant): string => {
    const variants = {
        primary: `
            bg-[var(--color-button-bg)] text-[var(--color-button-text)] border border-[var(--color-button-bg)]
            hover:bg-[var(--color-button-hover)] hover:border-[var(--color-button-hover)]
            active:bg-[var(--color-button-hover)] active:scale-95
            focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2
        `,
        secondary: `
            bg-[var(--color-surface-alt)] text-[var(--color-text-primary)] border border-[var(--color-border)]
            hover:bg-[var(--color-card-bg-hover)] hover:border-[var(--color-text-secondary)]
            active:bg-[var(--color-card-bg-hover)] active:scale-95
            focus-visible:ring-2 focus-visible:ring-[var(--color-text-secondary)] focus-visible:ring-offset-2
        `,
        outline: `
            bg-transparent text-[var(--color-accent)] border border-[var(--color-accent)]
            hover:bg-[var(--color-accent)] hover:text-[var(--color-button-text)]
            active:bg-[var(--color-accent)] active:scale-95
            focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2
        `,
        ghost: `
            bg-transparent text-[var(--color-text-primary)] border border-transparent
            hover:bg-[var(--color-surface-alt)] hover:text-[var(--color-text-primary)]
            active:bg-[var(--color-surface-alt)] active:scale-95
            focus-visible:ring-2 focus-visible:ring-[var(--color-border)] focus-visible:ring-offset-2
        `,
        danger: `
            bg-[var(--color-error)] text-white border border-[var(--color-error)]
            hover:bg-red-600 hover:border-red-600
            active:bg-red-600 active:scale-95
            focus-visible:ring-2 focus-visible:ring-[var(--color-error)] focus-visible:ring-offset-2
        `,
        dark: `
            bg-[var(--color-surface)] text-[var(--color-text-primary)] border border-[var(--color-border)]
            hover:bg-[var(--color-surface-elevated)] hover:border-[var(--color-text-secondary)]
            active:bg-[var(--color-surface-elevated)] active:scale-95
            focus-visible:ring-2 focus-visible:ring-[var(--color-border)] focus-visible:ring-offset-2
        `,
    };
    return variants[variant];
};

const getSizeStyles = (size: ButtonSize): string => {
    const sizes = {
        xs: "px-2 py-1 text-xs min-h-6",
        sm: "px-3 py-1.5 text-sm min-h-8",
        md: "px-4 py-2 text-sm min-h-10",
        lg: "px-6 py-3 text-base min-h-12",
        xl: "px-8 py-4 text-lg min-h-14",
    };
    return sizes[size];
};

const LoadingSpinner = ({ size }: { size: ButtonSize }) => {
    const spinnerSize = {
        xs: "w-3 h-3",
        sm: "w-4 h-4",
        md: "w-4 h-4",
        lg: "w-5 h-5",
        xl: "w-6 h-6",
    }[size];

    return (
        <div
            className={`${spinnerSize} animate-spin rounded-full border-2 border-current border-t-transparent`}
        />
    );
};

export const ButtonBase = ({
    disabled = false,
    loading = false,
    onClick,
    className = "",
    tooltip = { tooltip: "" },
    children,
    variant = "primary",
    size = "md",
    leftIcon,
    rightIcon,
    fullWidth = false,
    ...props
}: IButtonBase) => {
    const handleOnClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        if (disabled || loading) {
            return;
        }

        if (!onClick) {
            return;
        }

        onClick(event);
    };

    const cn = [
        // Base styles
        `inline-flex items-center justify-center gap-2 font-medium rounded-lg
         transition-all duration-200 ease-in-out outline-none focus:outline-none cursor-pointer
         select-none touch-manipulation`,

        // Variant styles
        getVariantStyles(variant),

        // Size styles
        getSizeStyles(size),

        // Width styles
        fullWidth ? "w-full" : "",

        // Custom className - moved before disabled styles to allow overrides
        className,

        // Disabled styles
        disabled || loading
            ? `
            opacity-50 cursor-not-allowed hover:cursor-not-allowed
            !bg-[var(--color-surface-alt)] !text-[var(--color-text-secondary)]
            !border-[var(--color-border)]
        `
            : "",
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <button
            disabled={disabled || loading}
            onClick={handleOnClick}
            className={cn}
            aria-label={String(tooltip.tooltip)}
            {...getTooltipProps(tooltip)}
            {...props}
        >
            {loading ? (
                <>
                    <LoadingSpinner size={size} />
                    {children && <span className="opacity-70">{children}</span>}
                </>
            ) : (
                <>
                    {leftIcon && <span className="shrink-0">{leftIcon}</span>}
                    {children && <span>{children}</span>}
                    {rightIcon && <span className="shrink-0">{rightIcon}</span>}
                </>
            )}
        </button>
    );
};
