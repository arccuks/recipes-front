import { DevicesApps, Password, TreeView } from "@carbon/icons-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Badge } from "@components/badge/Badge";
import { ButtonCrudAction } from "@components/buttons/ButtonCrudAction";
import { ButtonFilled } from "@components/buttons/ButtonFilled";
import { TableForm } from "@components/form/TableForm";
import { CrudActions } from "@components/table/components/CrudActions";
import { routes } from "../../constants/routes";
import { IResponse, useApi } from "../../hooks/useApi";
import { useRequestBuilder } from "../../hooks/useRequestBuilder";
import { IBaseModel } from "../../interfaces/IBaseModel";
import { IUser } from "../../interfaces/IUser";
import { UserPasswordChangeModal } from "./UserPasswordChangeModal";

const Users = () => {
    const endpoint = "user";
    const editLink = (item: IBaseModel) =>
        `/${endpoint.toLocaleLowerCase()}/${item.id}`;

    const navigate = useNavigate();
    const { post, isErrorResponse } = useRequestBuilder();

    const {
        post: get,
        data,
        columnHelper,
        remove,
        setData,
        loading,
    } = useApi<IUser, IUser>({
        endpoint,
    });

    const unblock = useCallback(
        async (e: React.MouseEvent, user: IUser) => {
            e.stopPropagation();

            const response = await post<IResponse>({
                body: JSON.stringify(user),
                url: "auth/unblock",
            });

            if (!response) {
                toast.error("Atbloķēšanas pieprasījums neizdevās!");
                return;
            }

            if (isErrorResponse(response)) {
                toast.error(response.message);
                return;
            }

            setData((prevData) =>
                prevData.map((u) =>
                    u.id === user.id ? { ...u, loginAttempts: 0 } : u,
                ),
            );
            toast.success(response.message);
        },
        [post, isErrorResponse, setData],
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
                        <ButtonFilled onClick={(e) => unblock(e, row.original)}>
                            Atbloķēt
                        </ButtonFilled>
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
    }, [columnHelper, remove, navigate, unblock]);

    const handleRowClick = (item: IBaseModel) => {
        navigate(editLink(item));
    };

    useEffect(() => {
        get();
    }, [get]);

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
