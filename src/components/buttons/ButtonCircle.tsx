import { Classname } from "../../utils/Classname";
import { IButtonBase } from "./ButtonBase";
import { ButtonFilled } from "./ButtonFilled";
import { BUTTON_CIRCLE_CLASSNAME } from "./buttonStyles";

export const ButtonCircle = ({ className, ...props }: IButtonBase) => {
    const cn = new Classname([BUTTON_CIRCLE_CLASSNAME]).add(className);

    return <ButtonFilled {...props} variant="dark" className={cn.classname} />;
};
