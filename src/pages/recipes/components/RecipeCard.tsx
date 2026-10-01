import { Alarm, ListChecked, Scales, TrashCan } from "@carbon/icons-react";
import { ButtonCircle } from "@components/buttons/ButtonCircle";
import { ImageCarousel } from "@components/image/ImageCarousel";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { routes } from "../../../constants/routes";
import { IRecipe } from "../../../interfaces/IRecipe";
import {
    imageKey,
    NO_IMAGE_PATH,
    resolveImageSrc,
} from "../../../utils/ImagePath";
import { RecipeTags } from "./RecipeTags";

export interface IRecipeCard extends IRecipe {
    /** Only supplied when the current user is allowed to delete - drives the trash button. */
    onDelete?: () => void;
}

export const RecipeCard = ({
    id,
    duration,
    recipeTags,
    name,
    recipeImages = [],
    onDelete,
}: IRecipeCard) => {
    const navigate = useNavigate();

    const openEdit = () => {
        if (!id) {
            toast.error("Bad data");
            return;
        }
        navigate(routes.recipeEdit.url(id));
    };

    const openScale = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();
        if (!id) {
            toast.error("Bad data");
            return;
        }
        navigate(routes.recipeScale.url(id));
    };

    const openChecklist = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();
        if (!id) {
            toast.error("Bad data");
            return;
        }
        navigate(routes.recipeView.url(id));
    };

    const handleDelete =(event: React.MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();
        onDelete?.();
    };

    const coverPath = resolveImageSrc(recipeImages[0]) ?? NO_IMAGE_PATH;

    const carouselImages = recipeImages.map((image, index) => ({
        key: imageKey(image, index),
        src: resolveImageSrc(image) ?? NO_IMAGE_PATH,
        alt: name,
    }));

    return (
        <div
            className="group flex flex-col bg-(--color-surface) border border-(--color-border) rounded-xl overflow-hidden
                cursor-pointer transition-all duration-200 
                hover:shadow-xl hover:shadow-black/50 hover:-translate-y-1 hover:border-(--color-accent)/40"
            onClick={openEdit}
        >
            {/* Image with gradient name overlay - several images become a carousel */}
            <div className="relative shrink-0">
                {carouselImages.length > 1 ? (
                    <ImageCarousel
                        images={carouselImages}
                        viewportClassName="h-48 aspect-auto rounded-none border-0"
                        showThumbnails={false}
                        showFullSizeLink={false}
                    />
                ) : (
                    <img
                        src={coverPath}
                        alt={name}
                        className="w-full h-48 object-cover block"
                    />
                )}
                <div className="absolute inset-0 pointer-events-none bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                <h3 className="absolute bottom-0 left-0 right-0 px-3 pb-3 pt-6 pointer-events-none text-white font-semibold text-sm leading-snug line-clamp-2 drop-shadow">
                    {name}
                </h3>
            </div>

            <RecipeTags recipeTags={recipeTags} />

            {/* Footer */}
            <div className="flex items-center justify-between px-3 pb-3 pt-2 mt-auto border-t border-(--color-border)">
                <span className="flex items-center gap-1.5 text-xs text-(--color-text-secondary)">
                    <Alarm size={14} />
                    {duration} min
                </span>
                <div className="flex items-center gap-1.5">
                    <ButtonCircle
                        tooltip={{ tooltip: routes.recipeView.name }}
                        onClick={openChecklist}
                    >
                        <ListChecked size={16} />
                    </ButtonCircle>
                    <ButtonCircle
                        tooltip={{ tooltip: "Mainīt porcijas" }}
                        onClick={openScale}
                    >
                        <Scales size={16} />
                    </ButtonCircle>
                    {onDelete && (
                        <ButtonCircle
                            className="text-red-400 hover:text-red-300"
                            tooltip={{ tooltip: "Dzēst" }}
                            onClick={handleDelete}
                        >
                            <TrashCan size={16} />
                        </ButtonCircle>
                    )}
                </div>
            </div>
        </div>
    );
};
