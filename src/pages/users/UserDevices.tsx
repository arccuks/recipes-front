import { createTableColumnHelper } from "@components/table/tableFeatures";
import { useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import { ButtonGoBack } from "@components/buttons/ButtonGoBack";
import { TableForm } from "@components/form/TableForm";
import { CrudActions } from "@components/table/components/CrudActions";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { displayDate } from "../../utils/DateUtils";

export interface IUserDeviceInfo {
    id: number;
    lastLogin: Date;
    firstLogin: Date;
    device: string;
}

const columnHelper = createTableColumnHelper<IUserDeviceInfo>();

export const UserDevices = () => {
    const { id } = useParams();

    const endpoint = `user-devices/${id}`;

    const { data, list, remove, loading } = useApi<
        IUserDeviceInfo,
        IUserDeviceInfo
    >({
        endpoint,
    });

    const columns = useMemo(() => {
        return [
            columnHelper.accessor("device", {
                header: "Ierīce",
            }),
            columnHelper.accessor("firstLogin", {
                header: "Pievienota",
                cell: ({ getValue }) => displayDate(getValue()),
            }),
            columnHelper.accessor("lastLogin", {
                header: "Pēdējā reize",
                cell: ({ getValue }) => displayDate(getValue()),
            }),
            columnHelper.display({
                header: "Darbības",
                size: 160,
                cell: ({ row }) => (
                    <CrudActions
                        item={row.original}
                        endpoint={endpoint}
                        onDeleteClick={remove}
                        hideEdit
                    />
                ),
            }),
        ];
    }, [endpoint, remove]);

    useEffect(() => {
        list();
    }, [list, endpoint]);

    return (
        <TableForm<IUserDeviceInfo>
            columns={columns}
            data={data}
            titleRoute={{
                ...routes.userDevices,
                url: routes.userDevices.url(id!),
            }}
            headerAction={<ButtonGoBack />}
            loading={loading}
        />
    );
};
