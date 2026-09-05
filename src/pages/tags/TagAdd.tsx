import { useEffect } from "react";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { useCreateAction } from "@hooks/useSaveAction";
import { ITag } from "../../interfaces/ITag";
import { TagForm } from "./TagForm";

export interface ITagsAdd {}

const TagsAdd = () => {
    const tag = useApi<ITag, ITag>({ endpoint: "tag" });
    const { item, setItem, loading } = tag;
    const save = useCreateAction(tag, routes.tagEdit.url, routes.tags.url);

    useEffect(() => {
        setItem({ name: "" });
    }, [setItem]);

    if (!item) {
        return null;
    }

    return (
        <TagForm
            item={item}
            action={save}
            setItem={setItem}
            loading={loading}
            header={routes.tagAdd.name}
        />
    );
};

export default TagsAdd;
