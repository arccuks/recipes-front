import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { routes } from "../../constants/routes";
import { useApi } from "../../hooks/useApi";
import { ITag } from "../../interfaces/ITag";
import { TagForm } from "./TagForm";

export interface ITagsEdit {
    id: string;
}

const TagEdit = () => {
    const {
        item,
        update,
        setItem,
        post: get,
    } = useApi<ITag, ITag>({
        endpoint: "tag",
    });
    const { id } = useParams();

    useEffect(() => {
        get({ id } as ITag);
    }, [get, id]);

    if (!item) {
        return null;
    }

    return (
        <TagForm
            item={item}
            action={update}
            setItem={setItem}
            header={routes.tagEdit.name}
        />
    );
};

export default TagEdit;
