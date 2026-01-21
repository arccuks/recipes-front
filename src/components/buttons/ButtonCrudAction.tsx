import { getTooltipProps } from "../../utils/Tooltip";
import { IButtonBase } from "./ButtonBase";

export interface IButtonCrudAction
    extends React.HtmlHTMLAttributes<HTMLButtonElement> {}

export const ButtonCrudAction = ({ children, tooltip = {} }: IButtonBase) => {
    return (
        <button
            className="pointer hover:bg-[var(--color-input-bg-hover)] rounded-full p-1 cursor-pointer m-0!"
            {...getTooltipProps(tooltip)}
        >
            {children}
        </button>
    );
};
