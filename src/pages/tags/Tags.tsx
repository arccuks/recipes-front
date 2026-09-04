import { createTableColumnHelper } from "@components/table/tableFeatures";
import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { TableForm } from "@components/form/TableForm";
import { CrudActions } from "@components/table/components/CrudActions";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { IBaseModel } from "../../interfaces/IBaseModel";
import { ITag } from "../../interfaces/ITag";

const columnHelper = createTableColumnHelper<ITag>();

const Tags = () => {
    const navigate = useNavigate();

    const endpoint = "tag";
    const editLink = (item: IBaseModel) =>
        `/${endpoint.toLocaleLowerCase()}/${item.id}`;

    const { list, data, remove, loading } = useApi<ITag, ITag>({
        endpoint,
    });

    const columns = useMemo(() => {
        return [
            columnHelper.accessor("name", {
                header: "Nosaukums",
            }),
            columnHelper.display({
                header: "Receptes",
                cell: ({ row }) => row.original.recipes?.length,
            }),
            columnHelper.display({
                header: "Darbības",
                size: 160,
                cell: ({ row }) => (
                    <CrudActions
                        item={row.original}
                        endpoint={endpoint}
                        onDeleteClick={remove}
                    />
                ),
            }),
        ];
    }, [remove]);

    useEffect(() => {
        list();
    }, [list]);

    const handleRowClick = (item: IBaseModel) => {
        navigate(editLink(item));
    };

    return (
        <TableForm
            addRoute={routes.tagAdd}
            titleRoute={routes.tags}
            data={data}
            columns={columns}
            onRowClick={handleRowClick}
            loading={loading}
        />
    );
};

export default Tags;
