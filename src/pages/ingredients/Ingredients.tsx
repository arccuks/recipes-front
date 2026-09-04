import { createTableColumnHelper } from "@components/table/tableFeatures";
import { TableForm } from "@components/form/TableForm";
import { CrudActions } from "@components/table/components/CrudActions";
import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { routes } from "../../constants/routes";
import { useApi } from "@api";
import { IBaseModel } from "../../interfaces/IBaseModel";
import { IIngredient } from "../../interfaces/IIngredient";

const columnHelper = createTableColumnHelper<IIngredient>();

const Ingredients = () => {
    const navigate = useNavigate();

    const endpoint = "ingredient";
    const editLink = (item: IBaseModel) =>
        `/${endpoint.toLocaleLowerCase()}/${item.id}`;

    const { list, data, remove, loading } = useApi<IIngredient, IIngredient>({
        endpoint,
    });

    const columns = useMemo(() => {
        return [
            columnHelper.accessor("name", {
                header: "Nosaukums",
            }),
            columnHelper.accessor((row) => row.recipes?.length ?? 0, {
                id: "recipes",
                header: "Receptes",
            }),
            columnHelper.display({
                header: "Darbības",
                size: 160,
                maxSize: 160,
                enableColumnFilter: false,
                cell: ({ row }) => (
                    <CrudActions
                        item={row.original}
                        endpoint={endpoint}
                        onDeleteClick={remove}
                    />
                ),
            }),
        ];
    }, [remove]);

    useEffect(() => {
        list();
    }, [list]);

    const handleRowClick = (item: IIngredient) => {
        navigate(editLink(item));
    };

    return (
        <TableForm
            addRoute={routes.ingredientAdd}
            titleRoute={routes.ingredients}
            onRowClick={handleRowClick}
            data={data}
            columns={columns}
            loading={loading}
        />
    );
};

export default Ingredients;
