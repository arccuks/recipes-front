import { ReactNode } from "react";
import { Layout } from "../../app/layouts/Layout";
import { Classname } from "../../utils/Classname";
import { ButtonFilled } from "../buttons/ButtonFilled";
import { ButtonGoBack } from "../buttons/ButtonGoBack";
import { Title } from "../header/Title";
import { Card } from "./Card";
import "./DefaultForm.css";

export interface IDefaultForm extends React.HtmlHTMLAttributes<HTMLDivElement> {
    onClick?: () => void;
    header: ReactNode;
    headerRightContent?: ReactNode;
    hideSaveButton?: boolean;
    contentClassName?: string;
    footerMidButton?: ReactNode;
}

export const DefaultForm = ({
    children,
    onClick,
    header,
    hideSaveButton,
    headerRightContent,
    contentClassName,
    footerMidButton,
}: IDefaultForm) => {
    const contentCn = new Classname("body p-4").add(contentClassName);

    return (
        <Layout>
            <div className="default-form wrapper px-4 py-3 gap-3 lg:px-8 lg:py-4 lg:gap-4 flex flex-col">
                <Card className="lg:flex lg:justify-between lg:items-center">
                    <Title>{header}</Title>
                    {headerRightContent}
                </Card>
                <div className="wrapper">
                    <div className={contentCn.classname}>{children}</div>
                </div>
                <div className="footer">
                    {!hideSaveButton && onClick && (
                        <ButtonFilled
                            className="uppercase w-full lg:w-auto"
                            onClick={onClick}
                            tooltip={{ tooltip: "Saglabāt" }}
                        >
                            Saglabāt
                        </ButtonFilled>
                    )}
                    {footerMidButton && footerMidButton}
                    <ButtonGoBack className={"w-full lg:w-auto"} />
                </div>
            </div>
        </Layout>
    );
};
