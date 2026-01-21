import { Classname } from "../../utils/Classname";
import { IButtonBase } from "./ButtonBase";
import { ButtonFilled } from "./ButtonFilled";

export const ButtonFilledForIcon = ({ className, ...props }: IButtonBase) => {
    const cn = new Classname([`!p-2 !rounded-full !min-h-0 !w-auto !h-auto`]).add(className);

    return <ButtonFilled {...props} className={cn.classname} />;
};
