import { ReactNode } from "react";
import { type RowData } from "@tanstack/react-table";
import { Layout } from "@app/layouts/Layout";
import { IRoute } from "../../constants/routes";
import { ButtonWithRoute } from "../buttons/ButtonWithRoute";
import { Title } from "../header/Title";
import { Spinner } from "../spinner";
import { ITable, Table } from "../table/Table";
import { Card } from "./Card";

export interface ITableForm<T extends RowData>
    extends ITable<T>, React.HtmlHTMLAttributes<HTMLDivElement> {
    titleRoute: IRoute;
    addRoute?: IRoute;
    headerAction?: ReactNode;
    loading?: boolean;
}

export const TableForm = <T extends RowData,>({
    titleRoute,
    addRoute,
    data,
    columns,
    children,
    onRowClick,
    headerAction,
    loading,
}: ITableForm<T>) => {
    return (
        <Layout>
            <div className="table-form grow px-4 lg:px-8 py-3 lg:py-4 gap-2 lg:gap-4 flex flex-col overflow-hidden">
                <Card className="flex items-center justify-between shrink-0">
                    <Title>{titleRoute.name}</Title>
                    {addRoute && <ButtonWithRoute route={addRoute} />}
                    {headerAction && headerAction}
                </Card>
                {children}
                {loading && (
                    <div className="flex grow items-center justify-center">
                        <Spinner text="Notiek datu ielāde..." />
                    </div>
                )}
                {!loading && !data?.length && <span>Nav datu</span>}
                {!loading && !!data?.length && (
                    <Card className="gap-2 lg:gap-4 flex flex-col grow overflow-hidden min-h-0">
                        <Table<T>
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
