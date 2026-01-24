import { ReactNode } from "react";

export interface ITabProps {
    label: string;
    icon?: ReactNode;
    disabled?: boolean;
    isActive: boolean;
    onClick: () => void;
}

export const Tab = ({
    label,
    icon,
    disabled = false,
    isActive,
    onClick,
}: ITabProps) => {
    const baseStyles = `
        relative flex items-center gap-2 px-4 py-3 font-medium
        transition-colors cursor-pointer border-b-2 -mb-px
        outline-none! focus:outline-none!
    `;

    const activeStyles = "border-(--color-accent) text-(--color-accent)";

    const inactiveStyles = `
        border-transparent text-(--color-text-secondary)
        hover:text-(--color-text-primary) hover:border-(--color-border)
    `;

    const disabledStyles = "opacity-50 cursor-not-allowed";

    const className = [
        baseStyles,
        isActive ? activeStyles : inactiveStyles,
        disabled ? disabledStyles : "",
    ].join(" ");

    return (
        <button
            onClick={() => !disabled && onClick()}
            disabled={disabled}
            className={className}
        >
            {icon}
            {label}
        </button>
    );
};
