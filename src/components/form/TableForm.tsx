import { ReactNode } from "react";
import { Layout } from "../../app/layouts/Layout";
import { IRoute } from "../../constants/routes";
import { ButtonWithRoute } from "../buttons/ButtonWithRoute";
import { Title } from "../header/Title";
import { ITable, Table } from "../table/Table";
import { Card } from "./Card";

export interface ITableForm<T>
    extends ITable<T>,
        React.HtmlHTMLAttributes<HTMLDivElement> {
    titleRoute: IRoute;
    addRoute?: IRoute;
    headerAction?: ReactNode;
}

export const TableForm = <T,>({
    titleRoute,
    addRoute,
    data,
    columns,
    children,
    onRowClick,
    headerAction,
}: ITableForm<T>) => {
    return (
        <Layout>
            <div className="table-form grow px-4 lg:px-8 py-3 lg:py-4 gap-2 lg:gap-4 flex flex-col overflow-hidden">
                <Card className="flex items-center justify-between flex-shrink-0">
                    <Title>{titleRoute.name}</Title>
                    {addRoute && <ButtonWithRoute route={addRoute} />}
                    {headerAction && headerAction}
                </Card>
                {children}
                {!data?.length && <span>Nav datu</span>}
                {!!data?.length && (
                    <Card className="gap-2 lg:gap-4 flex flex-col flex-grow overflow-hidden min-h-0">
                        <Table
                            data={data}
                            columns={columns}
                            onRowClick={onRowClick}
                        />
                    </Card>
                )}
            </div>
        </Layout>
    );
};
