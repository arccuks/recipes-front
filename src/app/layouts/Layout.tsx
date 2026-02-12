import { Classname } from "../../utils/Classname";
import { Footer } from "../footer/Footer";
import { Navigation } from "../navigation/Navigation";

export const Layout = ({
    children,
    className,
}: React.HtmlHTMLAttributes<HTMLDivElement>) => {
    const cn = new Classname([
        `flex flex-col lg:flex-row grow overflow-hidden bg-[var(--color-background)]`,
    ]).add(className);

    return (
        <div className={cn.classname}>
            <Navigation />
            <div className="flex flex-col grow overflow-hidden">
                {children}
                <Footer />
            </div>
        </div>
    );
};
