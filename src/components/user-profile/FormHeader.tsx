import { ReactNode } from "react";

export interface IFormHeader {
    title: string;
    action?: ReactNode;
}

export const FormHeader: React.FC<IFormHeader> = ({ title, action }) => {
    return (
        <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-(--color-text-primary)">
                {title}
            </h3>
            {action}
        </div>
    );
};
