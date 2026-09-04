import {
    type ColumnFiltersState,
    type RowData,
    flexRender,
    useTable,
} from "@tanstack/react-table";
import { useState } from "react";
import { ButtonOutlined } from "../buttons/ButtonOutlined";
import { Input } from "../input/Input";
import { BaseSelect } from "../selects/BaseSelect";
import { tableFeatures, type TableColumnDef } from "./tableFeatures";
import "./Table.css";

export interface ITable<T extends RowData> {
    data: T[];
    columns: TableColumnDef<T>[];
    onRowClick?: (rowData: T) => void;
}

export const Table = <T extends RowData,>({
    data,
    columns,
    onRowClick,
}: ITable<T>) => {
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

    const table = useTable({
        features: tableFeatures,
        columns,
        data,
        onColumnFiltersChange: setColumnFilters,
        state: {
            columnFilters,
        },
        defaultColumn: {
            size: 400,
        },
        initialState: {
            pagination: {
                pageIndex: 0,
                pageSize: 10,
            },
        },
    });

    return (
        <div className="flex flex-col grow overflow-hidden">
            <div className="table-wrapper grow overflow-hidden">
                <table className="table">
                    <thead>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <th
                                        key={header.id}
                                        style={{
                                            width: header.getSize(),
                                            maxWidth:
                                                header.column.columnDef.maxSize,
                                            minWidth:
                                                header.column.columnDef.minSize,
                                        }}
                                    >
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(
                                                  header.column.columnDef
                                                      .header,
                                                  header.getContext(),
                                              )}
                                        {header.column.getCanFilter() && (
                                            <input
                                                className="table-filter-input"
                                                type="text"
                                                value={
                                                    (header.column.getFilterValue() as string) ??
                                                    ""
                                                }
                                                onChange={(e) =>
                                                    header.column.setFilterValue(
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Filtrs..."
                                            />
                                        )}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.map((row) => {
                            const isClickable = !!onRowClick;
                            return (
                                <tr
                                    key={row.id}
                                    onClick={
                                        isClickable
                                            ? () => onRowClick?.(row.original)
                                            : undefined
                                    }
                                    className={`
                                        ${isClickable ? "cursor-pointer" : ""}
                                        ${isClickable ? "table-row-clickable" : "table-row-static"}
                                    `}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <td
                                            key={cell.id}
                                            style={{
                                                width: cell.column.getSize(),
                                                maxWidth:
                                                    cell.column.columnDef
                                                        .maxSize,
                                                minWidth:
                                                    cell.column.columnDef
                                                        .minSize,
                                            }}
                                        >
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext(),
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            );
                        })}
                    </tbody>
                    <tfoot>
                        {table.getFooterGroups().map((footerGroup) => (
                            <tr key={footerGroup.id}>
                                {footerGroup.headers.map((header) => (
                                    <th key={header.id}>
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(
                                                  header.column.columnDef
                                                      .footer,
                                                  header.getContext(),
                                              )}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </tfoot>
                </table>
            </div>

            {/* Fixed Pagination Controls */}
            <div className="shrink-0 mt-4 border-t border-(--color-border) pt-4">
                <div className="lg:hidden text-(--color-text-primary) flex items-center justify-between mb-2">
                    <span className=" ">
                        Lapa{" "}
                        <strong>
                            {table.state.pagination.pageIndex + 1} no{" "}
                            {table.getPageCount()}
                        </strong>
                    </span>
                    <span className="flex gap-1 items-center">
                        Doties uz:{" "}
                        <Input
                            type="number"
                            defaultValue={
                                table.state.pagination.pageIndex + 1
                            }
                            onBlur={(e) => {
                                const value = Number(e.target.value);
                                if (Number.isNaN(value)) return;

                                const clamped = Math.max(
                                    1,
                                    Math.min(value, table.getPageCount()),
                                );
                                table.setPageIndex(clamped - 1);
                                (e.target as HTMLInputElement).value =
                                    String(clamped);
                            }}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    const value = Number(
                                        (e.target as HTMLInputElement).value,
                                    );
                                    if (Number.isNaN(value)) return;

                                    const clamped = Math.max(
                                        1,
                                        Math.min(value, table.getPageCount()),
                                    );
                                    table.setPageIndex(clamped - 1);
                                    (e.target as HTMLInputElement).value =
                                        String(clamped);
                                }
                            }}
                            max={table.getPageCount()}
                            min={1}
                            style={{ width: "60px" }}
                        />
                    </span>
                </div>

                <div className="flex gap-2 lg:gap-1 items-center text-(--color-text-primary)">
                    <ButtonOutlined
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                        className="uppercase font-bold w-full lg:w-auto"
                    >
                        Iepriekšējā
                    </ButtonOutlined>
                    <span className="hidden lg:block">
                        Lapa{" "}
                        <strong>
                            {table.state.pagination.pageIndex + 1} no{" "}
                            {table.getPageCount()}
                        </strong>
                    </span>
                    <ButtonOutlined
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                        className="uppercase font-bold w-full lg:w-auto"
                    >
                        Nākošā
                    </ButtonOutlined>
                    <span className="gap-1 items-center hidden lg:flex">
                        Doties uz:{" "}
                        <Input
                            type="number"
                            defaultValue={
                                table.state.pagination.pageIndex + 1
                            }
                            onBlur={(e) => {
                                const value = Number(e.target.value);
                                if (Number.isNaN(value)) return;

                                const clamped = Math.max(
                                    1,
                                    Math.min(value, table.getPageCount()),
                                );
                                table.setPageIndex(clamped - 1);
                                (e.target as HTMLInputElement).value =
                                    String(clamped);
                            }}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    const value = Number(
                                        (e.target as HTMLInputElement).value,
                                    );
                                    if (Number.isNaN(value)) return;

                                    const clamped = Math.max(
                                        1,
                                        Math.min(value, table.getPageCount()),
                                    );
                                    table.setPageIndex(clamped - 1);
                                    (e.target as HTMLInputElement).value =
                                        String(clamped);
                                }
                            }}
                            max={table.getPageCount()}
                            min={1}
                            style={{ width: "60px" }}
                        />
                    </span>
                    <span className="hidden lg:block">
                        <BaseSelect
                            value={{
                                label: table.state.pagination.pageSize.toString(),
                                value: table.state.pagination.pageSize.toString(),
                            }}
                            onChange={(option) => {
                                table.setPageSize(Number(option?.value));
                            }}
                            options={[10, 20, 30, 40, 50].map((pageSize) => ({
                                label: pageSize.toString(),
                                value: pageSize.toString(),
                            }))}
                        />
                    </span>
                </div>
            </div>
        </div>
    );
};
