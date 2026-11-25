import React from "react";
import { Classname } from "../../utils/Classname";

export interface IBadge extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
    size?: 'sm' | 'md' | 'lg';
}

export const Badge: React.FC<IBadge> = ({
    children,
    className,
    variant = 'default',
    size = 'md',
    ...props
}) => {
    const baseClasses = "inline-flex items-center justify-center font-medium rounded-full whitespace-nowrap";

    const variantClasses = {
        default: "bg-[var(--color-orange-400)] text-white",
        secondary: "bg-[var(--color-surface-alt)] text-[var(--color-text-primary)] border border-[var(--color-border)]",
        success: "bg-green-100 text-green-800 border border-green-200",
        warning: "bg-yellow-100 text-yellow-800 border border-yellow-200",
        error: "bg-red-100 text-red-800 border border-red-200",
        info: "bg-(--color-info) text-white border border-(--color-info)"
    };

    const sizeClasses = {
        sm: "px-2 py-0.5 text-xs",
        md: "px-3 py-1 text-sm",
        lg: "px-4 py-1.5 text-base"
    };

    const cn = new Classname(baseClasses)
        .add(variantClasses[variant])
        .add(sizeClasses[size])
        .add(className);

    return (
        <div className={cn.classname} {...props}>
            {children}
        </div>
    );
};
