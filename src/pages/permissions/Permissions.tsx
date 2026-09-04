import { createTableColumnHelper } from "@components/table/tableFeatures";
import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { TableForm } from "@components/form/TableForm";
import { CrudActions } from "@components/table/components/CrudActions";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { IBaseModel } from "../../interfaces/IBaseModel.ts";
import { IPermission } from "../../interfaces/IPermission.ts";

const columnHelper = createTableColumnHelper<IPermission>();

const Permissions = () => {
    const navigate = useNavigate();
    const endpoint = "permission";
    const editLink = (item: IBaseModel) =>
        `/${endpoint.toLocaleLowerCase()}/${item.id}`;

    const { list, data, remove, loading } = useApi<IPermission, IPermission>({
        endpoint,
    });

    const columns = useMemo(() => {
        return [
            columnHelper.accessor("name", {
                header: "Nosaukums",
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
            addRoute={routes.permissionAdd}
            titleRoute={routes.permissions}
            data={data}
            columns={columns}
            onRowClick={handleRowClick}
            loading={loading}
        />
    );
};

export default Permissions;
