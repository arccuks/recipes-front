import { useEffect } from "react";
import { MultiValue } from "react-select";
import { useApi } from "../../hooks/useApi";
import { ITag } from "../../interfaces/ITag";
import { BaseMultiSelect, IMultiValueOption } from "./BaseMultiSelect";

export interface ITagSelect {
    tags: ITag[];
    onTagChange: (newValues: MultiValue<IMultiValueOption<ITag>>) => void;
    hideLabel?: boolean;
    disabled?: boolean;
}

export const TagSelect = ({
    onTagChange,
    tags,
    hideLabel,
    disabled,
}: ITagSelect) => {
    const { post: get, data } = useApi<ITag, ITag>({ endpoint: "tag" });

    useEffect(() => {
        get();
    }, [get]);

    const toOption = (Tags: ITag[]) => {
        return Tags.map((Tag) => ({
            label: Tag.name,
            value: Tag.id!,
            original: Tag,
        }));
    };

    return (
        <BaseMultiSelect<ITag>
            label={hideLabel ? undefined : "Tagi"}
            options={toOption(data)}
            value={toOption(tags)}
            onChange={onTagChange}
            disabled={disabled}
        />
    );
};
