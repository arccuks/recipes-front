import { Classname } from "../../utils/Classname";

export const Title = ({
    children,
    className,
}: React.HtmlHTMLAttributes<HTMLHeadingElement>) => {
    const cn = new Classname(
        `text-base text-center lg:text-left mb-0 lg:text-2xl text-[var(--color-text-primary)]`
    ).add(className);

    return <h2 className={cn.classname}>{children}</h2>;
};
