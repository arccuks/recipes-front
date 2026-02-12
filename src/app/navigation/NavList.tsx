import React from "react";

export interface INavList {
    children?: React.ReactNode;
}

export const NavList = ({ children }: INavList) => {
    return (
        <ul className="flex flex-col items-center gap-1 list-none m-0 p-0">
            {children}
        </ul>
    );
};
