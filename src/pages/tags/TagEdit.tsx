import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { ITag } from "../../interfaces/ITag";
import { TagForm } from "./TagForm";

export interface ITagsEdit {
    id: string;
}

const TagEdit = () => {
    const { item, update, setItem, find, loading } = useApi<ITag, ITag>({
        endpoint: "tag",
    });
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
            action={update}
            setItem={setItem}
            loading={loading}
            header={routes.tagEdit.name}
        />
    );
};

export default TagEdit;
