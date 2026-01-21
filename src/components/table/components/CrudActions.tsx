import { Edit, TrashCan } from "@carbon/icons-react";
import { useNavigate } from "react-router-dom";
import { AppPermissions } from "../../../constants/AppPermissions";
import { useAccessPermissions } from "../../../hooks/useAccessPermissions";
import { IBaseModel } from "../../../interfaces/IBaseModel";
import { ButtonCrudAction } from "../../buttons/ButtonCrudAction";

export interface ICrudActions<T extends IBaseModel> {
    item: T;
    endpoint: string;
    onDeleteClick: (item: T) => void;
    children?: React.ReactNode;
    deletePermission?: string;
    hideEdit?: boolean;
}

export const CrudActions = <T extends IBaseModel>({
    item,
    endpoint: apiKey,
    onDeleteClick,
    children,
    deletePermission,
    hideEdit,
}: ICrudActions<T>) => {
    const navigate = useNavigate();
    const { userHasPermission } = useAccessPermissions();
    const hasSpecificPermission = userHasPermission(deletePermission);
    const hasGlobalPermission = userHasPermission(AppPermissions.DeleteAll);
    const canDelete = hasSpecificPermission || hasGlobalPermission;
    const editLink = (item: T) => `/${apiKey.toLocaleLowerCase()}/${item.id}`;

    return (
        <div className="flex gap-1 items-center">
            {!hideEdit && (
                <ButtonCrudAction tooltip={{ tooltip: "Labot" }}>
                    <Edit
                        onClick={(e) => {
                            e.stopPropagation();
                            navigate(editLink(item));
                        }}
                    />
                </ButtonCrudAction>
            )}
            {canDelete && (
                <ButtonCrudAction tooltip={{ tooltip: "Dzēst" }}>
                    <TrashCan
                        onClick={(e) => {
                            e.stopPropagation();
                            onDeleteClick(item);
                        }}
                    />
                </ButtonCrudAction>
            )}
            {children}
        </div>
    );
};
