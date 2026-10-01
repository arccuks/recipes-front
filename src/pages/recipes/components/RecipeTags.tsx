import { IRecipeTag } from "../../../interfaces/IRecipeTag";
import { Tag } from "@components/tag/Tag";

export interface IRecipeTags {
    recipeTags: IRecipeTag[];
}

export const RecipeTags = ({ recipeTags }: IRecipeTags) => (
    <div className="flex flex-wrap gap-2 px-3 py-2 grow max-h-10 overflow-hidden">
        {recipeTags.map((rt, index) => (
            <Tag key={rt.id} colorIndex={index}>
                {rt.tag?.name}
            </Tag>
        ))}
        {!recipeTags.length && (
            <span className="text-xs text-(--color-text-secondary) italic whitespace-nowrap">
                Nav tagu
            </span>
        )}
    </div>
);
