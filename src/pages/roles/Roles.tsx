import { TreeView } from "@carbon/icons-react";
import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ButtonCrudAction } from "@components/buttons/ButtonCrudAction";
import { TableForm } from "@components/form/TableForm";
import { CrudActions } from "@components/table/components/CrudActions";
import { routes } from "../../constants/routes";
import { useApi } from "../../hooks/useApi";
import { IBaseModel } from "../../interfaces/IBaseModel";
import { IRole } from "../../interfaces/IRole";
import { PermissionList } from "./components/PermissionList";

const Roles = () => {
    const endpoint = "role";
    const navigate = useNavigate();
    const editLink = (item: IBaseModel) =>
        `/${endpoint.toLocaleLowerCase()}/${item.id}`;

    const {
        post: get,
        data,
        columnHelper,
        remove,
        loading,
    } = useApi<IRole, IRole>({
        endpoint,
    });

    const columns = useMemo(() => {
        return [
            columnHelper.accessor("name", {
                header: "Nosaukums",
            }),
            columnHelper.display({
                header: "Tiesības",
                size: 300,
                maxSize: 400,
                cell: ({ row }) => <PermissionList role={row.original} />,
            }),
            columnHelper.display({
                header: "Darbības",
                size: 160,
                cell: ({ row }) => (
                    <CrudActions
                        item={row.original}
                        endpoint={endpoint}
                        onDeleteClick={remove}
                    >
                        <ButtonCrudAction tooltip={{ tooltip: "Tiesības" }}>
                            <TreeView
                                onClick={(e) => {
                                    e.stopPropagation();
                                    navigate(
                                        routes.rolePermissions.url(
                                            row.original.id
                                        )
                                    );
                                }}
                            />
                        </ButtonCrudAction>
                    </CrudActions>
                ),
            }),
        ];
    }, [columnHelper, navigate, remove]);

    useEffect(() => {
        get();
    }, [get]);

    const handleRowClick = (item: IBaseModel) => {
        navigate(editLink(item));
    };

    return (
        <TableForm
            addRoute={routes.roleAdd}
            titleRoute={routes.role}
            data={data}
            columns={columns}
            onRowClick={handleRowClick}
            loading={loading}
        />
    );
};

export default Roles;
