import { useApi } from "@api";
import { Alarm, Restaurant } from "@carbon/icons-react";
import { ButtonFilled } from "@components/buttons/ButtonFilled";
import { DefaultForm } from "@components/form/DefaultForm";
import { Title } from "@components/header/Title";
import { routes } from "@constants/routes";
import { IRecipe } from "@interfaces/IRecipe";
import { useEffect } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { RecipeChecklist } from "./components/RecipeChecklist";

const RecipeView = () => {
    const { item, find, loading } = useApi<IRecipe, IRecipe>({
        endpoint: "recipe",
    });
    const { id } = useParams();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    useEffect(() => {
        find(id);
    }, [find, id]);

    if (!item?.id) {
        return null;
    }

    const requestedPortions = Number(searchParams.get("portions"));
    const isScaled = requestedPortions > 0 && item.portion > 0;
    const portions = isScaled ? requestedPortions : item.portion;
    const scale = isScaled ? requestedPortions / item.portion : 1;

    const openEdit = () => {
        navigate(routes.recipeEdit.url(item.id!));
    };

    return (
        <DefaultForm
            loading={loading}
            footerMidButton={
                <ButtonFilled
                    onClick={openEdit}
                    className="uppercase w-full lg:w-auto"
                >
                    Labot
                </ButtonFilled>
            }
        >
            <div className="flex flex-col gap-4 w-full">
                <header className="flex flex-col gap-1">
                    <Title className="text-left text-xl">{item.name}</Title>
                    <div className="flex items-center gap-4 text-sm text-(--color-text-secondary)">
                        <span className="flex items-center gap-1.5">
                            <Alarm size={16} />
                            {item.duration} min
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Restaurant size={16} />
                            {portions} porcijas
                            {isScaled && portions !== item.portion && (
                                <> (receptē {item.portion})</>
                            )}
                        </span>
                    </div>
                </header>
                <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(18rem,26rem)_1fr] lg:items-start lg:gap-10">
                    <div className="lg:sticky lg:top-0">
                        <RecipeChecklist
                            key={item.id}
                            recipeId={item.id}
                            recipeIngredients={item.recipeIngredients ?? []}
                            scale={scale}
                        />
                    </div>
                    {item.description && (
                        <section className="flex flex-col gap-1">
                            <h3 className="flex items-center min-h-9 font-semibold text-(--color-text-primary)">
                                Apraksts
                            </h3>
                            <div
                                className="text-(--color-text-primary) leading-relaxed [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:my-1 [&_p:not(:last-child)]:mb-2 [&_a]:text-(--color-accent) [&_a]:underline"
                                dangerouslySetInnerHTML={{
                                    __html: item.description,
                                }}
                            />
                        </section>
                    )}
                </div>
            </div>
        </DefaultForm>
    );
};

export default RecipeView;
