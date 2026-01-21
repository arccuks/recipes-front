import { ReactNode } from "react";
import { Footer } from "../footer/Footer";

export interface ILayoutLogin {
    children?: ReactNode;
    className?: string;
}

export const LayoutLogin = ({ children, className = "" }: ILayoutLogin) => {
    const cn = [className].filter(Boolean).join(" ");

    return (
        <div className={cn}>
            {children}
            <Footer className="text-[var(--color-text-primary)] bg-[var(--color-surface)]" />
        </div>
    );
};
