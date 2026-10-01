import { DevicesApps, Password, TreeView } from "@carbon/icons-react";
import { createTableColumnHelper } from "@components/table/tableFeatures";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Badge } from "@components/badge/Badge";
import { ButtonCrudAction } from "@components/buttons/ButtonCrudAction";
import { ButtonFilled } from "@components/buttons/ButtonFilled";
import { DeviceIcon } from "@components/device/DeviceIcon";
import { TableForm } from "@components/form/TableForm";
import { CrudActions } from "@components/table/components/CrudActions";
import { routes } from "../../constants/routes";
import { useUserApi } from "@api";
import { IBaseModel } from "../../interfaces/IBaseModel";
import { IUser } from "../../interfaces/IUser";
import { displayDate } from "../../utils/DateUtils";
import { UserPasswordChangeModal } from "./UserPasswordChangeModal";

const columnHelper = createTableColumnHelper<IUser>();

// Green this calendar month, yellow the two before it, red anything older.
const lastActivityColor = (value: string) => {
    const date = new Date(value);
    const now = new Date();
    const monthsAgo =
        (now.getFullYear() - date.getFullYear()) * 12 +
        now.getMonth() -
        date.getMonth();

    if (monthsAgo <= 0) return "text-(--color-success)";
    if (monthsAgo <= 2) return "text-(--color-warning)";
    return "text-(--color-error)";
};

const Users = () => {
    const endpoint = "user";
    const editLink = (item: IBaseModel) =>
        `/${endpoint.toLocaleLowerCase()}/${item.id}`;

    const navigate = useNavigate();

    const { list, data, remove, setData, loading, unblock } = useUserApi();

    const handleUnblock = useCallback(
        async (e: React.MouseEvent, user: IUser) => {
            e.stopPropagation();

            const response = await unblock(user);
            if (!response) return;

            setData((prevData) =>
                prevData.map((u) =>
                    u.id === user.id ? { ...u, loginAttempts: 0 } : u,
                ),
            );
            toast.success(response.message);
        },
        [unblock, setData],
    );

    const [passwordModalUser, setPasswordModalUser] = useState<IUser | null>(
        null,
    );

    const columns = useMemo(() => {
        return [
            columnHelper.accessor("name", {
                header: "Vārds",
            }),
            columnHelper.accessor("surname", {
                header: "Uzvārds",
            }),
            columnHelper.accessor("username", {
                header: "Lietotājvārds",
            }),
            columnHelper.accessor("loginAttempts", {
                header: "Bloķēts",
                cell: ({ row, getValue }) => {
                    const loginAttempts = getValue();

                    if (!loginAttempts) {
                        return;
                    }

                    if (loginAttempts < 3) {
                        return <Badge>{getValue()}</Badge>;
                    }

                    return (
                        <ButtonFilled
                            onClick={(e) => handleUnblock(e, row.original)}
                        >
                            Atbloķēt
                        </ButtonFilled>
                    );
                },
            }),
            columnHelper.accessor((user) => user.lastActivity?.date, {
                id: "lastActivity",
                header: "Pēdējā aktivitāte",
                cell: ({ row, getValue }) => {
                    const lastActivity = row.original.lastActivity;

                    if (!lastActivity) {
                        return (
                            <span className="text-(--color-error) italic whitespace-nowrap">
                                Nav datu
                            </span>
                        );
                    }

                    return (
                        <span
                            className="inline-flex items-center gap-2 whitespace-nowrap"
                            title={lastActivity.device ?? undefined}
                        >
                            <DeviceIcon device={lastActivity.device} />
                            <span className={lastActivityColor(lastActivity.date)}>
                                {displayDate(getValue())}
                            </span>
                        </span>
                    );
                },
            }),
            columnHelper.display({
                header: "Lomas",
                cell: ({ row }) => {
                    return row.original.roles
                        ?.map((role) => role.name)
                        .join(", ");
                },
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
                        <ButtonCrudAction tooltip={{ tooltip: "Lomas" }}>
                            <TreeView
                                onClick={(e) => {
                                    e.stopPropagation();
                                    navigate(
                                        routes.userRoles.url(row.original.id),
                                    );
                                }}
                            />
                        </ButtonCrudAction>
                        <ButtonCrudAction
                            tooltip={{ tooltip: "Lietotāja ierīces" }}
                        >
                            <DevicesApps
                                onClick={(e) => {
                                    e.stopPropagation();
                                    navigate(
                                        routes.userDevices.url(row.original.id),
                                    );
                                }}
                            />
                        </ButtonCrudAction>
                        <ButtonCrudAction
                            tooltip={{ tooltip: "Mainīt paroli" }}
                        >
                            <Password
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setPasswordModalUser(row.original);
                                }}
                            />
                        </ButtonCrudAction>
                    </CrudActions>
                ),
            }),
        ];
    }, [remove, navigate, handleUnblock]);

    const handleRowClick = (item: IBaseModel) => {
        navigate(editLink(item));
    };

    useEffect(() => {
        list();
    }, [list]);

    return (
        <>
            <TableForm
                addRoute={routes.userAdd}
                titleRoute={routes.users}
                data={data}
                columns={columns}
                onRowClick={handleRowClick}
                loading={loading}
            />
            <UserPasswordChangeModal
                user={passwordModalUser}
                onClose={() => setPasswordModalUser(null)}
            />
        </>
    );
};

export default Users;
