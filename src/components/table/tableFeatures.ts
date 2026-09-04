import {
    columnFilteringFeature,
    columnSizingFeature,
    columnVisibilityFeature,
    createColumnHelper,
    createFilteredRowModel,
    createPaginatedRowModel,
    createSortedRowModel,
    filterFns,
    rowPaginationFeature,
    rowSortingFeature,
    sortFns,
    tableFeatures as defineTableFeatures,
    type ColumnDef,
    type RowData,
} from "@tanstack/react-table";

/**
 * TanStack Table v9 no longer ships every feature by default - each table has to
 * declare the ones it uses. `Table` is the only table in the app, so this is the
 * single feature set: column filtering, sorting, pagination, visibility and sizing.
 */
export const tableFeatures = defineTableFeatures({
    columnFilteringFeature,
    columnSizingFeature,
    columnVisibilityFeature,
    rowPaginationFeature,
    rowSortingFeature,
    filteredRowModel: createFilteredRowModel(),
    paginatedRowModel: createPaginatedRowModel(),
    sortedRowModel: createSortedRowModel(),
    filterFns,
    sortFns,
});

/** Column definition bound to the app's feature set. */
export type TableColumnDef<T extends RowData> = ColumnDef<
    typeof tableFeatures,
    T,
    // biome-ignore lint/suspicious/noExplicitAny: TanStack Table columnHelper returns mixed value types
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    any
>;

/**
 * `createColumnHelper` with the app's feature set pre-bound, so pages keep
 * declaring `const columnHelper = createTableColumnHelper<IThing>()`.
 */
export const createTableColumnHelper = <T extends RowData>() =>
    createColumnHelper<typeof tableFeatures, T>();
