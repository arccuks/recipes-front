import { useEffect } from "react";
import { SingleValue } from "react-select";
import { useApi } from "../../hooks/useApi";
import { IBaseModel } from "../../interfaces/IBaseModel";
import { IRole } from "../../interfaces/IRole";
import { BaseSelect, ISingleValueOption } from "./BaseSelect";

export interface IRoleSelect {
    onChange: (newValues: SingleValue<ISingleValueOption<IRole>>) => void;
    hideLabel?: boolean;
    disabled?: boolean;
    value?: IRole;
    filter?: (value: SingleValue<ISingleValueOption<IRole>>) => boolean;
}

export const RoleSelect = ({
    onChange,
    value,
    hideLabel,
    disabled,
    filter,
}: IRoleSelect) => {
    const { post, data } = useApi<IRole, IBaseModel>({
        endpoint: "role",
    });

    useEffect(() => {
        post();
    }, [post]);

    const toOption = (Tags: IRole[]) => {
        if (!filter) {
            return Tags.map((Tag) => ({
                label: Tag.name,
                value: Tag.id!,
                original: Tag,
            }));
        }

        return Tags.map((Tag) => ({
            label: Tag.name,
            value: Tag.id!,
            original: Tag,
        })).filter((value) => filter(value));
    };

    const findValue = () => {
        const matchedValue = data.find(
            (permission) => permission.id === value?.id
        );

        return {
            label: matchedValue?.name || "",
            value: matchedValue?.id?.toString(),
            original: matchedValue,
        } as SingleValue<ISingleValueOption<IRole>>;
    };

    return (
        <BaseSelect<IRole>
            label={hideLabel ? undefined : "Lomas"}
            options={toOption(data)}
            value={findValue()}
            onChange={onChange}
            disabled={disabled}
            classNameWrapper="flex-1"
        />
    );
};
