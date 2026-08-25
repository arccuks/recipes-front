import { InputHTMLAttributes, useRef } from "react";
import { Classname } from "../../utils/Classname";
import { Label } from "../label/Label";
import "./Input.css";

export interface IInput extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    onEnter?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
    inputWrapperClass?: string;
}

export const Input = ({
    label,
    onEnter,
    type = "text",
    inputWrapperClass = "",
    className = "",
    ...props
}: IInput) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleEnterKeyDown = (
        event: React.KeyboardEvent<HTMLInputElement>,
    ) => {
        if (props.onKeyDown) {
            props.onKeyDown(event);
            return;
        }

        if (event.key === "Enter" && onEnter) {
            onEnter(event);
        }
    };

    const handleFocus = () => {
        if (
            type === "number" &&
            inputRef.current &&
            inputRef.current.value === "0"
        ) {
            inputRef.current.select();
        }
    };

    const iwClass = new Classname("input-wrapper").add(inputWrapperClass);
    const cn =
        new Classname(`px-3 py-2 cursor-pointer border border-[var(--color-input-border)] bg-[var(--color-input-bg)]
            rounded-[var(--control-radius)] outline-none text-[var(--color-text-primary)]
        disabled:border-[var(--input-color-border-disabled)] disabled:bg-(--input-color-background-disabled) disabled:text-(--color-text-disabled) disabled:cursor-not-allowed        
        hover:bg-[var(--color-input-bg-hover)]
        `).add(className);

    return (
        <div className={iwClass.classname}>
            <Label label={label} className="mb-1" />
            <input
                ref={inputRef}
                className={cn.classname}
                type={type}
                {...props}
                onKeyDown={handleEnterKeyDown}
                onFocus={handleFocus}
                autoComplete="on"
            />
        </div>
    );
};
