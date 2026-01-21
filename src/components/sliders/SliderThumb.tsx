import { useEffect, useRef } from "react";
import { getTooltipProps } from "../../utils/Tooltip";

export interface ISliderThumb {
    isMin?: boolean;
    onTouchStart: (isMin: boolean) => (e: React.TouchEvent) => void;
    onMouseDown: (isMin: boolean) => (e: React.MouseEvent) => void;
    onMouseUp?: () => void;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
    percent: (value: number) => void;
    value: number;
}

export const SliderThumb = ({
    onTouchStart,
    onMouseDown,
    onMouseUp,
    onMouseEnter,
    onMouseLeave,
    percent,
    value,
    isMin = false,
}: ISliderThumb) => {
    const thumbClassNameBase =
        "absolute w-4 h-4 bg-[var(--color-button-bg)] rounded-full cursor-pointer -top-[0.375rem] hover:bg-[var(--color-button-hover)]";

    const thumbRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const node = thumbRef.current;
        if (!node) return;

        const handleTouchStart = (e: TouchEvent) => {
            e.preventDefault();
            onTouchStart?.(isMin)?.(e as unknown as React.TouchEvent);
        };

        node.addEventListener("touchstart", handleTouchStart, {
            passive: false,
        });

        return () => {
            node.removeEventListener("touchstart", handleTouchStart);
        };
    }, [onTouchStart, isMin]);

    return (
        <div
            ref={thumbRef}
            className={thumbClassNameBase}
            style={{
                left: `${percent(value)}%`,
                transform: "translateX(-50%)",
            }}
            onMouseDown={onMouseDown(isMin)}
            onMouseUp={onMouseUp}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            {...getTooltipProps({
                tooltipId: isMin ? "sliderthumb-min" : "sliderthumb-max",
                tooltip: value,
            })}
        />
    );
};
