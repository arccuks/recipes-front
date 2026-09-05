import { ReactNode } from "react";
import { getTooltipProps, TooltipInput } from "../../utils/Tooltip";
import { ButtonSize, ButtonVariant, getButtonClassName } from "./buttonStyles";

export type { ButtonSize, ButtonVariant };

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

const LoadingSpinner = ({ size }: { size: ButtonSize }) => {
    const spinnerSize = {
        xs: "w-3 h-3",
        sm: "w-4 h-4",
        md: "w-4 h-4",
        lg: "w-5 h-5",
        xl: "w-6 h-6",
        none: "w-4 h-4",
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
    // The HTML default is "submit", which fires the form on every button that only meant to
    // handle its own click. Submitting is the rare case here, so it is the one that says so.
    type = "button",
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

    const cn = getButtonClassName({
        variant,
        size,
        fullWidth,
        className,
        disabled: disabled || loading,
    });

    return (
        <button
            type={type}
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
