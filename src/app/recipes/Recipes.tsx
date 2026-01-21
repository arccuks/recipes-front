import { AddAlt } from "@carbon/icons-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ButtonFilled } from "../../components/buttons/ButtonFilled";
import { Card } from "../../components/form/Card";
import { Title } from "../../components/header/Title";
import { routes } from "../../constants/routes";
import { useApi } from "../../hooks/useApi";
import { IRecipe } from "../../interfaces/IRecipe";
import { IRecipeSearchDto } from "../../interfaces/IRecipeSearchDto";
import { useLoadingOverlay } from "../../overlay/LoadingOverlayContext";
import { Layout } from "../layouts/Layout";
import { RecipeCard } from "./components/RecipeCard";
import { RecipeFilters } from "./components/RecipeFilters";

export const Recipes = () => {
    const { enableGlobalOverlay } = useLoadingOverlay();
    const endpoint = "recipe";
    const { post: get, data } = useApi<IRecipe, IRecipeSearchDto>({
        endpoint,
    });

    const navigate = useNavigate();

    useEffect(() => {
        get();

        enableGlobalOverlay(false);
    }, [get, enableGlobalOverlay]);

    const openAdd = () => {
        navigate(routes.recipeAdd.url);
    };

    return (
        <Layout>
            <div className="px-4 lg:px-8 flex flex-col gap-2 lg:gap-4 py-3 lg:py-4 overflow-auto [scrollbar-color:var(--color-scrollbar)]">
                <Card className="flex items-center lg:hidden">
                    <Title>Receptes</Title>
                    <ButtonFilled
                        className="add !p-1 !rounded-full ml-auto lg:hidden"
                        tooltip={{ tooltip: "Pievienot" }}
                        onClick={openAdd}
                    >
                        <AddAlt size={32} />
                    </ButtonFilled>
                </Card>
                <Card className="flex" maximizeText="Meklētājs">
                    <RecipeFilters get={get} />
                    <ButtonFilled
                        className="add !p-1 !rounded-full m-auto hidden lg:block"
                        tooltip={{ tooltip: "Pievienot" }}
                        onClick={openAdd}
                    >
                        <AddAlt size={32} />
                    </ButtonFilled>
                </Card>
                <Card className="flex flex-wrap gap-4 justify-center">
                    {data.map((recipe, index) => (
                        <RecipeCard key={`${recipe.id}-${index}`} {...recipe} />
                    ))}
                </Card>
            </div>
        </Layout>
    );
};

export default Recipes;
