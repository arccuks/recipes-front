import { NavLink } from "react-router-dom";
import { IRoute } from "../../constants/routes";
import { getTooltipProps } from "../../utils/Tooltip";
import "./NavItem.css";

export interface INavItem {
    route: IRoute;
}

export const NavItem = ({ route }: INavItem) => {
    return (
        <li
            className="nav-item border-t border-[var(--color-border)] first:border-t-0 lg:border-t-0 lg:border-r lg:border-r-[var(--color-border)] lg:last:border-r-0"
            {...getTooltipProps({ tooltip: route.name })}
        >
            <NavLink
                className="block w-full py-3 lg:py-2 px-4 lg:px-6 text-center
                         text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]
                         hover:bg-[var(--color-surface-alt)]/50
                         transition-colors duration-200 ease-in-out
                         uppercase font-medium text-sm tracking-wide
                         relative overflow-hidden"
                style={{ outline: 'none', boxShadow: 'none' }}
                to={route.url}
            >
                <span className="relative z-10">{route.icon || route.name}</span>
            </NavLink>
        </li>
    );
};
