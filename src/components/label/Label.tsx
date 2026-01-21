import { Classname } from "../../utils/Classname";
// import "./Label.css";

export interface ILabel extends React.LabelHTMLAttributes<HTMLLabelElement> {
    label?: string;
}

export const Label = ({ label, className, ...props }: ILabel) => {
    if (!label) {
        return null;
    }

    const cn = new Classname(
        "text-sm cursor-text font-medium text-[var(--color-text-primary)]"
    ).add(className);

    return (
        <label {...props} className={cn.classname}>
            {label}
        </label>
    );
};
