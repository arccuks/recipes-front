import { Tooltip } from "react-tooltip";

export interface ITooltipWrapper {
    id?: string;
    isOpen?: boolean;
}

export const TooltipWrapper = ({ id = "tooltip", isOpen }: ITooltipWrapper) => {
    return <Tooltip id={id} opacity={1} isOpen={isOpen} />;
};
