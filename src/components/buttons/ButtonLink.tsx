import { ReactNode } from "react";
import { Classname } from "../../utils/Classname";
import { getTooltipProps, TooltipInput } from "../../utils/Tooltip";
import {
    BUTTON_CIRCLE_CLASSNAME,
    ButtonSize,
    ButtonVariant,
    getButtonClassName,
} from "./buttonStyles";

export interface IButtonLink
    extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string;
    children?: ReactNode;
    tooltip?: TooltipInput;
    variant?: ButtonVariant;
    size?: ButtonSize;
    fullWidth?: boolean;
    /** Opens in a new tab, with the `rel` that a new tab needs. */
    external?: boolean;
}

/**
 * A link that looks like a button. Anything that goes to a URL belongs here rather than in a
 * `<button>` with `navigate` or `window.open` - only an anchor gives the browser its own
 * navigation: middle click, ctrl click, "open in new tab" and "copy link address".
 */
export const ButtonLink = ({
    href,
    children,
    className = "",
    tooltip = { tooltip: "" },
    variant = "primary",
    size = "md",
    fullWidth = false,
    external = false,
    ...props
}: IButtonLink) => {
    const cn = getButtonClassName({ variant, size, fullWidth, className });

    return (
        <a
            href={href}
            className={cn}
            aria-label={tooltip.tooltip ? String(tooltip.tooltip) : undefined}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            {...getTooltipProps(tooltip)}
            {...props}
        >
            {children}
        </a>
    );
};

/** The anchor twin of `ButtonCircle` - same round icon shape, still a real link. */
export const ButtonLinkCircle = ({ className, ...props }: IButtonLink) => {
    const cn = new Classname([BUTTON_CIRCLE_CLASSNAME]).add(className);

    return <ButtonLink {...props} variant="dark" className={cn.classname} />;
};
