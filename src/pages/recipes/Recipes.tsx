import { ButtonCircle } from "@/components/buttons/ButtonCircle";
import { Layout } from "@app/layouts/Layout";
import { Add } from "@carbon/icons-react";
import { Card } from "@components/form/Card";
import { Title } from "@components/header/Title";
import { routes } from "@constants/routes";
import { useLoadingOverlay } from "@hooks/overlay/LoadingOverlayContext";
import { useApi } from "@hooks/useApi";
import { IRecipe } from "@interfaces/IRecipe";
import { IRecipeSearchDto } from "@interfaces/IRecipeSearchDto";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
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
            <div className="px-4 lg:px-8 flex flex-col gap-2 lg:gap-4 py-3 lg:py-4 overflow-auto">
                <Card className="flex items-center lg:hidden">
                    <Title>Receptes</Title>
                    <ButtonCircle
                        className="p-1! ml-auto"
                        tooltip={{ tooltip: "Pievienot" }}
                        onClick={openAdd}
                    >
                        <Add size={16} />
                    </ButtonCircle>
                </Card>
                <Card className="flex" maximizeText="Meklētājs">
                    <RecipeFilters get={get} count={data.length} />
                    <div className=" items-center hidden! lg:flex! border-l border-(--color-border) pl-4">
                        <ButtonCircle
                            className="p-1!"
                            tooltip={{ tooltip: "Pievienot" }}
                            onClick={openAdd}
                        >
                            <Add size={24} />
                        </ButtonCircle>
                    </div>
                </Card>
                <Card>
                    <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-4">
                        {data.map((recipe, index) => (
                            <RecipeCard key={`${recipe.id}-${index}`} {...recipe} />
                        ))}
                    </div>
                </Card>
            </div>
        </Layout>
    );
};

export default Recipes;
