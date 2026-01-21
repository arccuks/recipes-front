export interface ITooltipProps {
    [key: string]: string | boolean | undefined;
}

export interface TooltipInput {
    tooltip?: string | number;
    tooltipId?: string;
    place?: string;
}

export const getTooltipProps = ({
    tooltip,
    place = "top",
    tooltipId = "tooltip",
}: TooltipInput): ITooltipProps =>
    tooltip || typeof tooltip === "number"
        ? {
              "data-tooltip-id": tooltipId,
              "data-tooltip-content":
                  typeof tooltip === "number" ? String(tooltip) : tooltip,
              "data-tooltip-place": place,
          }
        : {};
