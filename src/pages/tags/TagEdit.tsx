import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { useUpdateAction } from "@hooks/useSaveAction";
import { ITag } from "../../interfaces/ITag";
import { TagForm } from "./TagForm";

export interface ITagsEdit {
    id: string;
}

const TagEdit = () => {
    const tag = useApi<ITag, ITag>({ endpoint: "tag" });
    const { item, setItem, find, loading } = tag;
    const save = useUpdateAction(tag, routes.tags.url);
    const { id } = useParams();

    useEffect(() => {
        find(id);
    }, [find, id]);

    if (!item) {
        return null;
    }

    return (
        <TagForm
            item={item}
            action={save}
            setItem={setItem}
            loading={loading}
            header={routes.tagEdit.name}
        />
    );
};

export default TagEdit;
