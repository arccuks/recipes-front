import { ReactNode } from "react";
import Select, { MultiValue } from "react-select";
import { Label } from "../label/Label";
import "./BaseSelect.css";

export interface IMultiValueOption<T> {
    label: string;
    value: string | number;
    original: T;
}

export interface ISelect<T> {
    label?: string;
    options: MultiValue<IMultiValueOption<T>>;
    value: MultiValue<IMultiValueOption<T>>;
    onChange: (newValues: MultiValue<IMultiValueOption<T>>) => void;
    onAddButtonClick?: () => void;
    children?: ReactNode;
    className?: string;
    disabled?: boolean;
    isMulti?: boolean;
    noOptionsElement?: () => ReactNode;
    onInputChange?: (newInput: string) => void;
    input?: string;
}

export const BaseMultiSelect = <T,>({
    label,
    options,
    value,
    onChange,
    children,
    className = "container",
    disabled,
    noOptionsElement,
    onInputChange,
    input,
}: ISelect<T>) => {
    const handleOnChange = (newValues: MultiValue<IMultiValueOption<T>>) => {
        if (disabled) {
            return;
        }

        if (!onChange) {
            return;
        }

        onChange(newValues);
    };

    return (
        <div className="select">
            <Label label={label} />
            <div className="relative">
                <Select
                    styles={{
                        container: (provided) => ({
                            ...provided,
                            maxWidth: "100%",
                        }),
                    }}
                    options={options}
                    onChange={handleOnChange}
                    isMulti
                    value={value}
                    classNamePrefix="select"
                    className={className}
                    isDisabled={disabled}
                    menuPortalTarget={document.body}
                    inputValue={input}
                    isClearable
                    noOptionsMessage={noOptionsElement}
                    onInputChange={onInputChange}
                />
            </div>
            {children}
        </div>
    );
};
