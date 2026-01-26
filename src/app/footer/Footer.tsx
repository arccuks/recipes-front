import { useMemo } from "react";
import { Classname } from "../../utils/Classname";

export const Footer = ({
    className = "",
}: React.HtmlHTMLAttributes<HTMLElement>) => {
    const year = useMemo(() => {
        const currentYear = new Date().getFullYear();

        if (currentYear <= 2025) {
            return currentYear;
        }

        return `2025-${currentYear}`;
    }, []);

    const cn = new Classname(
        "text-center p-2 lg:p-3 text-sm lg:mt-auto text-xs lg:text-sm text-[var(--color-text-primary)]",
    ).add(className);

    return (
        <footer className={cn.classname}>
            <p>&copy; {year} NextBytes. All rights reserved.</p>
            <p>Version 1.0.1 - Fast Ingredient Add</p>
        </footer>
    );
};
