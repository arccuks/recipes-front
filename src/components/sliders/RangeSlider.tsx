import React, { useRef, useState } from "react";
import { Label } from "../label/Label";
import { TooltipWrapper } from "../tooltip/TooltipWrapper";
import "./RangeSlider.css";
import { SliderThumb } from "./SliderThumb";

export interface IRangeSlider {
    value: [number, number]; // controlled value
    min: number;
    max: number;
    onChange: (range: [number, number]) => void;
    label?: string;
}

export const RangeSlider = ({
    min,
    max,
    value,
    label,
    onChange,
}: IRangeSlider) => {
    const sliderRef = useRef<HTMLDivElement>(null);

    const [minVal, maxVal] = value;

    const clamp = (val: number) => Math.min(max, Math.max(min, val));
    const [isDraggingThumb, setIsDraggingThumb] = useState(false);

    const calcValueFromPosition = (clientX: number): number => {
        const rect = sliderRef.current!.getBoundingClientRect();
        const percent = (clientX - rect.left) / rect.width;
        return clamp(Math.round(percent * (max - min) + min));
    };

    const handleClick = (e: React.MouseEvent) => {
        const clickedValue = calcValueFromPosition(e.clientX);
        const distToMin = Math.abs(clickedValue - minVal);
        const distToMax = Math.abs(clickedValue - maxVal);

        if (distToMin < distToMax) {
            onChange([clamp(Math.min(clickedValue, maxVal)), maxVal]);
        } else {
            onChange([minVal, clamp(Math.max(clickedValue, minVal))]);
        }
    };

    const handleDrag = (clientX: number, isMin: boolean) => {
        const newVal = calcValueFromPosition(clientX);
        if (isMin) {
            onChange([clamp(Math.min(newVal, maxVal)), maxVal]);
        } else {
            onChange([minVal, clamp(Math.max(newVal, minVal))]);
        }
    };

    const handleThumbMouseDown =
        (isMin: boolean) => (e: React.MouseEvent | React.TouchEvent) => {
            e.preventDefault();
            setIsDraggingThumb(true);

            const isTouchEvent = (
                e: TouchEvent | MouseEvent
            ): e is TouchEvent => "touches" in e;

            const handleMove = (moveEvent: MouseEvent | TouchEvent) => {
                const clientX = isTouchEvent(moveEvent)
                    ? moveEvent.touches[0].clientX
                    : (moveEvent as MouseEvent).clientX;

                handleDrag(clientX, isMin);
            };

            const handleMouseUp = () => {
                setIsDraggingThumb(false);
                document.removeEventListener("mousemove", handleMove);
                document.removeEventListener("mouseup", handleMouseUp);
                document.removeEventListener("touchmove", handleMove);
                document.removeEventListener("touchend", handleMouseUp);
            };

            document.addEventListener("mousemove", handleMove);
            document.addEventListener("mouseup", handleMouseUp);
            document.addEventListener("touchmove", handleMove, {
                passive: false,
            });
            document.addEventListener("touchend", handleMouseUp, {
                passive: false,
            });
        };

    const percent = (val: number) => ((val - min) / (max - min)) * 100;

    return (
        <div className="range-slider-wrapper">
            <Label label={label} />
            <div className="range-slider mx-2 lg:mx-0">
                <div
                    ref={sliderRef}
                    onClick={handleClick}
                    className="bg-[var(--color-input-placeholder)] h-1 relative rounded cursor-pointer"
                >
                    {/* Active range line */}
                    <div
                        className="absolute h-1 bg-[var(--color-button-bg)] rounded hover:bg-[var(--color-button-hover)]"
                        style={{
                            left: `${percent(minVal)}%`,
                            width: `${percent(maxVal) - percent(minVal)}%`,
                        }}
                    />

                    {/* Min Thumb */}
                    <SliderThumb
                        isMin
                        onTouchStart={handleThumbMouseDown}
                        onMouseDown={handleThumbMouseDown}
                        percent={percent}
                        value={minVal}
                    />

                    {/* Max Thumb */}
                    <SliderThumb
                        onTouchStart={handleThumbMouseDown}
                        onMouseDown={handleThumbMouseDown}
                        percent={percent}
                        value={maxVal}
                    />

                    <TooltipWrapper
                        id="sliderthumb-min"
                        isOpen={isDraggingThumb}
                    />

                    <TooltipWrapper
                        id="sliderthumb-max"
                        isOpen={isDraggingThumb}
                    />
                </div>
            </div>
        </div>
    );
};
