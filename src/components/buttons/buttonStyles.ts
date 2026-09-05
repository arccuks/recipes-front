// The look of a control, kept apart from the components so that a button, a circle button and
// an anchor can all wear it - and so that fast refresh keeps working in the component files.

// Button variants for different use cases
export type ButtonVariant =
    | "primary"
    | "secondary"
    | "outline"
    | "ghost"
    | "danger"
    | "dark"
    | "bare";
export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl" | "none";

/** The round icon shape, worn by `ButtonCircle` and `ButtonLinkCircle`. */
export const BUTTON_CIRCLE_CLASSNAME = `!p-2 !rounded-full !min-h-0 !w-auto !h-auto`;

export interface IButtonStyle {
    variant?: ButtonVariant;
    size?: ButtonSize;
    fullWidth?: boolean;
    disabled?: boolean;
    className?: string;
}

// Utility functions for button styling
const getVariantStyles = (variant: ButtonVariant): string => {
    const variants = {
        primary: `
            bg-[var(--color-button-bg)] text-[var(--color-button-text)] border border-[var(--color-button-bg)]
            hover:bg-[var(--color-button-hover)] hover:border-[var(--color-button-hover)]
            active:bg-[var(--color-button-hover)] active:scale-95
        `,
        secondary: `
            bg-[var(--color-surface-alt)] text-[var(--color-text-primary)] border border-[var(--color-border)]
            hover:bg-[var(--color-card-bg-hover)] hover:border-[var(--color-text-secondary)]
            active:bg-[var(--color-card-bg-hover)] active:scale-95
        `,
        outline: `
            bg-transparent text-[var(--color-accent)] border border-[var(--color-accent)]
            hover:bg-[var(--color-accent)] hover:text-[var(--color-button-text)]
            active:bg-[var(--color-accent)] active:scale-95
        `,
        ghost: `
            bg-transparent text-[var(--color-text-primary)] border border-transparent
            hover:bg-[var(--color-surface-alt)] hover:text-[var(--color-text-primary)]
            active:bg-[var(--color-surface-alt)] active:scale-95
        `,
        danger: `
            bg-[var(--color-error)] text-white border border-[var(--color-error)]
            hover:bg-red-600 hover:border-red-600
            active:bg-red-600 active:scale-95
        `,
        dark: `
            bg-[var(--color-surface)] text-[var(--color-text-primary)] border border-[var(--color-border)]
            hover:bg-[var(--color-surface-elevated)] hover:border-[var(--color-text-secondary)]
            active:bg-[var(--color-surface-elevated)] active:scale-95
        `,
        /**
         * No colours at all. For a control that is a surface for its own content - an image
         * tile - where every button colour would only be overridden away again.
         */
        bare: "",
    };
    return variants[variant];
};

const getSizeStyles = (size: ButtonSize): string => {
    const sizes = {
        xs: "px-2 py-1 text-xs min-h-[var(--control-height-xs)]",
        sm: "px-3 py-1.5 text-sm min-h-[var(--control-height-sm)]",
        md: "px-4 py-2 text-sm min-h-[var(--control-height)]",
        lg: "px-6 py-3 text-base min-h-[var(--control-height-lg)]",
        xl: "px-8 py-4 text-lg min-h-[var(--control-height-xl)]",
        /** No padding and no minimum height - the content is the whole control. */
        none: "",
    };
    return sizes[size];
};

/**
 * The look of a button, without the element. `ButtonLink` uses it to give an anchor the same
 * look - a real navigation stays an `<a>`, so ctrl click and "copy link address" keep working.
 */
export const getButtonClassName = ({
    variant = "primary",
    size = "md",
    fullWidth = false,
    disabled = false,
    className = "",
}: IButtonStyle): string =>
    [
        // Base styles
        `inline-flex items-center justify-center gap-2 font-medium rounded-[var(--control-radius)]
         transition-all duration-200 ease-in-out outline-none focus:outline-none cursor-pointer
         select-none touch-manipulation
         focus-visible:shadow-[var(--control-focus-ring)]`,

        // Variant styles
        getVariantStyles(variant),

        // Size styles
        getSizeStyles(size),

        // Width styles
        fullWidth ? "w-full" : "",

        // Custom className - moved before disabled styles to allow overrides
        className,

        // Disabled styles
        disabled
            ? `
            cursor-not-allowed hover:cursor-not-allowed
            !bg-[var(--control-disabled-bg)] !text-[var(--control-disabled-text)]
            !border-[var(--control-disabled-border)]
        `
            : "",
    ]
        .filter(Boolean)
        .join(" ");
