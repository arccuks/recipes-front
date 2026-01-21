import { useEffect } from "react";
import { SingleValue } from "react-select";
import { useApi } from "../../hooks/useApi";
import { IBaseModel } from "../../interfaces/IBaseModel";
import { IPermission } from "../../interfaces/IPermission";
import { BaseSelect, ISingleValueOption } from "./BaseSelect";

export interface IPermissionSelect {
    onChange: (newValues: SingleValue<ISingleValueOption<IPermission>>) => void;
    hideLabel?: boolean;
    disabled?: boolean;
    value?: IPermission;
    filter?: (value: SingleValue<ISingleValueOption<IPermission>>) => boolean;
}

export const PermissionSelect = ({
    onChange,
    value,
    hideLabel,
    disabled,
    filter,
}: IPermissionSelect) => {
    const { post, data } = useApi<IPermission, IBaseModel>({
        endpoint: "permission",
    });

    useEffect(() => {
        post();
    }, [post]);

    const toOption = (Tags: IPermission[]) => {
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
        } as SingleValue<ISingleValueOption<IPermission>>;
    };

    return (
        <BaseSelect<IPermission>
            label={hideLabel ? undefined : "Tiesības"}
            options={toOption(data)}
            value={findValue()}
            onChange={onChange}
            disabled={disabled}
            classNameWrapper="flex-1"
        />
    );
};
