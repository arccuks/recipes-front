import {
    CheckmarkFilled,
    InformationFilled,
    WarningAltFilled,
    WarningFilled,
} from "@carbon/icons-react";
import { ReactNode } from "react";

export type AlertVariant = "info" | "success" | "warning" | "error";

export interface IAlert {
    variant?: AlertVariant;
    title?: string;
    children: ReactNode;
    icon?: ReactNode;
    showIcon?: boolean;
    onClose?: () => void;
    className?: string;
}

const variantStyles: Record<AlertVariant, string> = {
    info: `
        bg-blue-50 border-blue-200 text-blue-800
        dark:bg-blue-950 dark:border-blue-800 dark:text-blue-200
    `,
    success: `
        bg-green-50 border-green-200 text-green-800
        dark:bg-green-950 dark:border-green-800 dark:text-green-200
    `,
    warning: `
        bg-yellow-50 border-yellow-200 text-yellow-800
        dark:bg-yellow-950 dark:border-yellow-700 dark:text-yellow-200
    `,
    error: `
        bg-red-50 border-red-200 text-red-800
        dark:bg-red-950 dark:border-red-800 dark:text-red-200
    `,
};

const variantIcons: Record<AlertVariant, ReactNode> = {
    info: <InformationFilled size={20} />,
    success: <CheckmarkFilled size={20} />,
    warning: <WarningAltFilled size={20} />,
    error: <WarningFilled size={20} />,
};

export const Alert = ({
    variant = "info",
    title,
    children,
    icon,
    showIcon = true,
    className = "",
}: IAlert) => {
    const baseStyles = `
        flex items-center gap-3 p-4 rounded-lg border 
    `;

    const cn = [baseStyles, variantStyles[variant], className].join(" ");

    return (
        <div className={cn} role="alert">
            {showIcon && (
                <span className="shrink-0">
                    {icon ?? variantIcons[variant]}
                </span>
            )}
            <div className="flex-1 min-w-0">
                {title && <p className="font-semibold mb-1">{title}</p>}
                <div className="text-sm">{children}</div>
            </div>
        </div>
    );
};
