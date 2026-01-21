import { AddAlt } from "@carbon/icons-react";
import { useNavigate } from "react-router-dom";
import { IRoute } from "../../constants/routes";
import { IButtonBase } from "./ButtonBase";
import { ButtonFilled } from "./ButtonFilled";

export interface IButtonWithRoute extends IButtonBase {
    route: IRoute;
}

export const ButtonWithRoute = ({ route, ...props }: IButtonWithRoute) => {
    const navigate = useNavigate();

    return (
        <ButtonFilled
            {...props}
            onClick={() => navigate(route.url)}
            className="!p-1 !rounded-full"
            tooltip={{ tooltip: route.name }}
        >
            <AddAlt size={32} />
        </ButtonFilled>
    );
};
