import { Layout } from "@app/layouts/Layout";
import { ReactNode } from "react";
import { ButtonFilled } from "../buttons/ButtonFilled";
import { ButtonGoBack } from "../buttons/ButtonGoBack";
import { Card } from "./Card";
import "./DefaultForm.css";

export interface IDefaultForm extends React.HtmlHTMLAttributes<HTMLDivElement> {
    onClick?: () => void;
    hideSaveButton?: boolean;
    contentClassName?: string;
    footerMidButton?: ReactNode;
    /** Shows a spinner in the save button and ignores further clicks. */
    loading?: boolean;
}

export const DefaultForm = ({
    children,
    onClick,
    hideSaveButton,
    footerMidButton,
    loading,
}: IDefaultForm) => {
    return (
        <Layout className="">
            <div className="default-form wrapper px-4 py-3 gap-3 lg:px-8 lg:py-4 lg:gap-4 flex flex-col overflow-auto!">
                <Card className="flex flex-col gap-2">{children}</Card>
                <div className="flex gap-1 justify-end relative">
                    {!hideSaveButton && onClick && (
                        <ButtonFilled
                            className="uppercase w-full lg:w-auto"
                            onClick={onClick}
                            loading={loading}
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
