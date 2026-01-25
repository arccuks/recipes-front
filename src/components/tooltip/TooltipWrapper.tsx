import { Tooltip } from "react-tooltip";

export interface ITooltipWrapper {
    id?: string;
    isOpen?: boolean;
    className?: string;
}

export const TooltipWrapper = ({
    id = "tooltip",
    isOpen,
    ...props
}: ITooltipWrapper) => {
    return <Tooltip id={id} opacity={1} isOpen={isOpen} {...props} />;
};
