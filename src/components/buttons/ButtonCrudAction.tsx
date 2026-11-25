import { getTooltipProps } from "../../utils/Tooltip";
import { IButtonBase } from "./ButtonBase";

export interface IButtonCrudAction
    extends React.HtmlHTMLAttributes<HTMLButtonElement> {}

export const ButtonCrudAction = ({
    children,
    tooltip = {},
    onClick,
}: IButtonBase) => {
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();
        onClick?.(event);
    };

    return (
        <button
            type="button"
            className="pointer hover:bg-[var(--color-input-bg-hover)] rounded-full p-1 cursor-pointer m-0!"
            onClick={handleClick}
            {...getTooltipProps(tooltip)}
        >
            {children}
        </button>
    );
};
