import { Alarm } from "@carbon/icons-react";
import { ButtonFilled } from "@components/buttons/ButtonFilled";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { routes } from "../../../constants/routes";
import { IRecipe } from "../../../interfaces/IRecipe";

export interface IRecipeCard extends IRecipe {}

// Beautiful tag color variants for dark theme with high contrast text
const getTagStyle = (index: number): string => {
    const styles = [
        // Primary accent - bright blue
        "bg-blue-500/20 text-blue-300 border border-blue-500/40",
        // Success variant - bright green
        "bg-green-500/20 text-green-300 border border-green-500/40",
        // Warning variant - bright amber
        "bg-amber-500/20 text-amber-300 border border-amber-500/40",
        // Purple variant - bright purple
        "bg-purple-500/20 text-purple-300 border border-purple-500/40",
        // Pink variant - bright pink
        "bg-pink-500/20 text-pink-300 border border-pink-500/40",
        // Teal variant - bright teal
        "bg-teal-500/20 text-teal-300 border border-teal-500/40",
        // Indigo variant - bright indigo
        "bg-indigo-500/20 text-indigo-300 border border-indigo-500/40",
        // Orange variant - bright orange
        "bg-orange-500/20 text-orange-300 border border-orange-500/40",
    ];

    return styles[index % styles.length];
};

export const RecipeCard = ({
    id,
    duration,
    recipeTags,
    name,
    image,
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

    const imagePath = () => {
        if (image) {
            return `${import.meta.env.VITE_API_BASE_URL}/${image}`;
        }

        return "/No-Image-Placeholder.svg";
    };

    return (
        <div
            className="flex flex-col bg-(--color-surface) border border-(--color-border) rounded-xl w-70 overflow-hidden
            cursor-pointer hover:scale-102 hover:bg-(--color-card-bg-hover) "
            onClick={openEdit}
        >
            <img
                src={imagePath()}
                alt="missing image"
                className="w-full h-60 border-b border-(--color-border) object-cover"
            />
            <h3 className="border-b border-(--color-border) text-md text-center py-2 grow text-bold text-(--color-text-primary)">
                {name}
            </h3>
            <div className="flex p-2 gap-2">
                <div className="flex flex-col grow gap-2">
                    <h4 className="flex text-xs align-items-center text-(--color-text-secondary)">
                        <Alarm /> {duration} minūtes
                    </h4>
                    <div className="flex gap-2 flex-wrap max-h-8 overflow-hidden">
                        {recipeTags.map((rt, index) => (
                            <span
                                key={rt.id}
                                className={`
                                    inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium
                                    transition-all duration-200 hover:scale-105
                                    ${getTagStyle(index)}
                                `}
                            >
                                {rt.tag?.name}
                            </span>
                        ))}

                        {!recipeTags.length && (
                            <span
                                className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium
                                border border-(--color-border) bg-(--color-surface-alt)
                                text-(--color-text-secondary) opacity-60"
                            >
                                Nav tagu
                            </span>
                        )}
                    </div>
                </div>
                <div className="content-end">
                    <ButtonFilled onClick={openScale}>Porcijas</ButtonFilled>
                </div>
            </div>
        </div>
    );
};
