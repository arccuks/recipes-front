import { IRole } from "../../../interfaces/IRole";
import "./List.css";

export const PermissionList = ({ role }: { role: IRole }) => {
    return (
        <div className="list">
            {role.permissions?.map((ri) => ri.name).join(", ")}
        </div>
    );
};
