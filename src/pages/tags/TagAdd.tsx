import { useEffect } from "react";
import { routes } from "../../constants/routes";
import { useApi } from "../../hooks/useApi";
import { ITag } from "../../interfaces/ITag";
import { TagForm } from "./TagForm";

export interface ITagsAdd {}

const TagsAdd = () => {
    const { item, create, setItem } = useApi<ITag, ITag>({
        endpoint: "tag",
    });

    useEffect(() => {
        setItem({ name: "" });
    }, [setItem]);

    if (!item) {
        return null;
    }

    return (
        <TagForm
            item={item}
            action={create}
            setItem={setItem}
            header={routes.tagAdd.name}
        />
    );
};

export default TagsAdd;
