import { ReactNode } from "react";
import { Label } from "../label/Label";

export interface IFieldGroup {
    label: string;
    children: ReactNode;
}

export const FieldGroup: React.FC<IFieldGroup> = ({ label, children }) => {
    return (
        <div className="space-y-1">
            <Label label={label} />
            {children}
        </div>
    );
};
