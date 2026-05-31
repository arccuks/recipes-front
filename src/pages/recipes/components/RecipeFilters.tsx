import { Close } from "@carbon/icons-react";
import { useRef, useState } from "react";
import { Input } from "@components/input/Input";
import { IngredientSelect } from "@components/selects/IngredientSelect";
import { TagSelect } from "@components/selects/TagSelect";
import { RangeSlider } from "@components/sliders/RangeSlider";
import { IIngredient } from "@interfaces/IIngredient";
import { ITag } from "@interfaces/ITag";
import { IRecipeSearchDto } from "../../../interfaces/IRecipeSearchDto";

export interface IRecipeFilters {
    get: (item: IRecipeSearchDto) => Promise<boolean>;
    count?: number;
}

const DEFAULT_QUERY: IRecipeSearchDto = {
    durationMin: 0,
    durationMax: 200,
    ingredients: [],
    tags: [],
    name: "",
};

type FilterChip =
    | { kind: "name"; label: string }
    | { kind: "duration"; label: string }
    | { kind: "ingredient"; label: string; id: number | string | undefined }
    | { kind: "tag"; label: string; id: number | string | undefined };

export const RecipeFilters = ({ get, count }: IRecipeFilters) => {
    const [filters, setFilters] = useState<IRecipeSearchDto>(DEFAULT_QUERY);
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const searchDebounced = (next: IRecipeSearchDto) => {
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => get(next), 400);
    };

    const searchNow = (next: IRecipeSearchDto) => {
        if (debounceRef.current) clearTimeout(debounceRef.current);
        get(next);
    };

    const patch = (partial: Partial<IRecipeSearchDto>, immediate = false) => {
        const next = { ...filters, ...partial };
        setFilters(next);
        if (immediate) searchNow(next);
        else searchDebounced(next);
    };

    const clearAll = () => {
        setFilters(DEFAULT_QUERY);
        searchNow(DEFAULT_QUERY);
    };

    // Pure data — no closures over debounceRef
    const filterChips: FilterChip[] = [
        ...(filters.name
            ? [{ kind: "name" as const, label: `"${filters.name}"` }]
            : []),
        ...(filters.durationMin !== 0 || filters.durationMax !== 200
            ? [{ kind: "duration" as const, label: `${filters.durationMin}–${filters.durationMax} min` }]
            : []),
        ...filters.ingredients.map((ing: IIngredient) => ({
            kind: "ingredient" as const,
            label: ing.name,
            id: ing.id,
        })),
        ...filters.tags.map((tag: ITag) => ({
            kind: "tag" as const,
            label: tag.name,
            id: tag.id,
        })),
    ];

    const removeChip = (chip: FilterChip) => {
        switch (chip.kind) {
            case "name":
                patch({ name: "" }, true);
                break;
            case "duration":
                patch({ durationMin: 0, durationMax: 200 }, true);
                break;
            case "ingredient":
                patch({ ingredients: filters.ingredients.filter((i) => i.id !== chip.id) }, true);
                break;
            case "tag":
                patch({ tags: filters.tags.filter((t) => t.id !== chip.id) }, true);
                break;
        }
    };

    const hasActive = filterChips.length > 0;

    return (
        <div className="flex flex-col gap-3 grow">
            {/* Filter inputs */}
            <div className="flex gap-4 flex-wrap items-end">
                <div className="w-full lg:w-60">
                    <Input
                        label="Nosaukums"
                        value={filters.name}
                        onChange={(e) => patch({ name: e.target.value })}
                    />
                </div>
                <div className="w-full lg:w-60">
                    <RangeSlider
                        label="Ilgums, min"
                        value={[filters.durationMin, filters.durationMax]}
                        min={0}
                        max={200}
                        onChange={(val) => {
                            if (Array.isArray(val)) {
                                patch({ durationMin: val[0], durationMax: val[1] });
                            }
                        }}
                    />
                </div>
                <div className="w-full lg:w-60">
                    <IngredientSelect
                        onIngredientChange={(vals) =>
                            patch({ ingredients: vals.map((v) => v.original) }, true)
                        }
                        ingredients={filters.ingredients}
                    />
                </div>
                <div className="w-full lg:w-60">
                    <TagSelect
                        onTagChange={(vals) =>
                            patch({ tags: vals.map((v) => v.original) }, true)
                        }
                        tags={filters.tags}
                    />
                </div>
            </div>

            {/* Active chips + result count */}
            {(hasActive || count !== undefined) && (
                <div className="flex items-center gap-2 flex-wrap min-h-6 lg:pr-4">
                    {filterChips.map((chip, i) => (
                        <span
                            key={i}
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs
                                bg-(--color-accent)/15 text-(--color-accent) border border-(--color-accent)/30"
                        >
                            {chip.label}
                            <button
                                type="button"
                                className="flex items-center hover:opacity-60 transition-opacity"
                                onClick={() => removeChip(chip)}
                            >
                                <Close size={12} />
                            </button>
                        </span>
                    ))}
                    {hasActive && (
                        <button
                            type="button"
                            className="text-xs text-(--color-text-secondary) hover:text-(--color-text-primary) underline underline-offset-2 transition-colors"
                            onClick={clearAll}
                        >
                            Notīrīt visu
                        </button>
                    )}
                    {count !== undefined && (
                        <span className="ml-auto text-xs text-(--color-text-secondary)">
                            {count} receptes
                        </span>
                    )}
                </div>
            )}
        </div>
    );
};
