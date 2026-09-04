import { useEffect } from "react";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { ITag } from "../../interfaces/ITag";
import { TagForm } from "./TagForm";

export interface ITagsAdd {}

const TagsAdd = () => {
    const { item, create, setItem, loading } = useApi<ITag, ITag>({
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
            loading={loading}
            header={routes.tagAdd.name}
        />
    );
};

export default TagsAdd;
