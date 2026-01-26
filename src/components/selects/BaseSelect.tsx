import { ReactNode } from "react";
import Select, { MultiValue, SingleValue } from "react-select";
import { Classname } from "../../utils/Classname";
import { Label } from "../label/Label";
import "./BaseSelect.css";

export interface ISingleValueOption<T> {
    label: string;
    value: string | number;
    original?: T;
}

export interface ISelect<T> {
    label?: string;
    options: MultiValue<ISingleValueOption<T>>;
    value: SingleValue<ISingleValueOption<T>>;
    onChange: (newValues: SingleValue<ISingleValueOption<T>>) => void;
    children?: ReactNode;
    className?: string;
    disabled?: boolean;
    isMulti?: boolean;
    classNameWrapper?: string;
}

export const BaseSelect = <T,>({
    label,
    options,
    value,
    onChange,
    children,
    className = "container",
    disabled,
    classNameWrapper = "",
}: ISelect<T>) => {
    const wrapperClassName = new Classname(["select", classNameWrapper]);

    const handleOnChange = (newValues: SingleValue<ISingleValueOption<T>>) => {
        if (disabled) {
            return;
        }

        if (!onChange) {
            return;
        }

        onChange(newValues);
    };

    return (
        <div className={wrapperClassName.classname}>
            <Label label={label} />
            <Select
                options={options}
                onChange={handleOnChange}
                value={value}
                classNamePrefix="select"
                className={className}
                isDisabled={disabled}
                menuPortalTarget={document.body}
                menuPlacement="auto"
            />
            {children}
        </div>
    );
};
