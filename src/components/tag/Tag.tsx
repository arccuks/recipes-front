import React from "react";

const TAG_STYLES = [
    "bg-blue-500/20 text-blue-300 border-blue-500/40",
    "bg-green-500/20 text-green-300 border-green-500/40",
    "bg-amber-500/20 text-amber-300 border-amber-500/40",
    "bg-purple-500/20 text-purple-300 border-purple-500/40",
    "bg-pink-500/20 text-pink-300 border-pink-500/40",
    "bg-teal-500/20 text-teal-300 border-teal-500/40",
    "bg-indigo-500/20 text-indigo-300 border-indigo-500/40",
    "bg-orange-500/20 text-orange-300 border-orange-500/40",
];

export interface ITagProps {
    children: React.ReactNode;
    /** Picks the colour from the palette, wrapping around past its end. */
    colorIndex?: number;
    /** Makes the tag a button. */
    onClick?: () => void;
}

export const Tag = ({ children, colorIndex = 0, onClick }: ITagProps) => {
    const className = `inline-flex items-center h-6 px-2 rounded-full text-xs font-medium border whitespace-nowrap shrink-0 ${TAG_STYLES[colorIndex % TAG_STYLES.length]}`;

    if (!onClick) {
        return <span className={className}>{children}</span>;
    }

    return (
        <button
            type="button"
            className={`${className} cursor-pointer transition-all hover:brightness-125 hover:scale-105`}
            onClick={onClick}
        >
            {children}
        </button>
    );
};
