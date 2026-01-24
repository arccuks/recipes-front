import { ReactNode } from "react";

export interface ITabButton<T extends string = string> {
    tab: T;
    activeTab: T;
    onTabChange: (tab: T) => void;
    icon?: ReactNode;
    label: string;
    disabled?: boolean;
}

export const TabButton = <T extends string = string>({
    tab,
    activeTab,
    onTabChange,
    icon,
    label,
    disabled = false
}: ITabButton<T>) => {
    const isActive = activeTab === tab;

    const baseStyles = `
        flex items-center gap-2 px-4 py-2 rounded-lg font-medium
        transition-colors cursor-pointer
    `;

    const activeStyles = 'bg-[var(--color-accent)] text-white';

    const inactiveStyles = `
        text-[var(--color-text-secondary)]
        hover:bg-[var(--color-surface-alt)]
        hover:text-[var(--color-text-primary)]
    `;

    const disabledStyles = 'opacity-50 cursor-not-allowed';

    const className = [
        baseStyles,
        isActive ? activeStyles : inactiveStyles,
        disabled ? disabledStyles : ''
    ].join(' ');

    return (
        <button
            onClick={() => !disabled && onTabChange(tab)}
            disabled={disabled}
            className={className}
        >
            {icon}
            {label}
        </button>
    );
};
