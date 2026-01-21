import { Maximize, Subtract } from "@carbon/icons-react";
import React, { useState } from "react";
import { Classname } from "../../utils/Classname";
import { getTooltipProps } from "../../utils/Tooltip";

export interface ICard extends React.HtmlHTMLAttributes<HTMLDivElement> {
    maximizeText?: string;
}

export const Card = ({
    children,
    className,
    maximizeText,
    ...props
}: ICard) => {
    const [minimized, setMinimized] = useState(false);
    const cn = new Classname(
        `bg-[var(--color-surface-alt)] p-2 lg:p-4 rounded-xl shadow-[var(--shadow-card)] relative`
    )
        .add(className)
        .add("hidden", !!maximizeText && minimized);

    const onClick = () => {
        setMinimized(!minimized);
    };

    return (
        <>
            <div
                className={`bg-[var(--color-surface)] rounded-full p-1 text-[var(--color-text-primary)] ml-auto hover:bg-[var(--color-surface-alt)] cursor-pointer ${
                    maximizeText && minimized ? "block" : "hidden"
                }`}
                {...getTooltipProps({ tooltip: maximizeText, place: "left" })}
            >
                <Maximize size={16} onClick={onClick} />
            </div>
            <div {...props} className={cn.classname}>
                {maximizeText && (
                    <Subtract
                        {...getTooltipProps({
                            tooltip: "Samazināt",
                            place: "left",
                        })}
                        size={16}
                        className="absolute bg-[var(--color-background)] rounded-full p-1 right-1 top-1 text-[var(--color-text-primary)] hover:bg-[var(--color-surface)] cursor-pointer"
                        onClick={onClick}
                    />
                )}
                {children}
            </div>
        </>
    );
};
