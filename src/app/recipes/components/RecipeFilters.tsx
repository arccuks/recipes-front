import { useState } from "react";
import { ButtonFilled } from "../../../components/buttons/ButtonFilled";
import { ButtonOutlined } from "../../../components/buttons/ButtonOutlined";
import { Input } from "../../../components/input/Input";
import { IngredientSelect } from "../../../components/selects/IngredientSelect";
import { TagSelect } from "../../../components/selects/TagSelect";
import { RangeSlider } from "../../../components/sliders/RangeSlider";
import { IRecipeSearchDto } from "../../../interfaces/IRecipeSearchDto";
import "./RecipeFilters.css";

export interface IRecipeFilters {
    get: (item: IRecipeSearchDto) => Promise<boolean>;
}

export const RecipeFilters = ({ get }: IRecipeFilters) => {
    const [defaultQuery] = useState<IRecipeSearchDto>({
        durationMin: 0,
        durationMax: 200,
        ingredients: [],
        tags: [],
        name: "",
    });
    const [filters, setFilters] = useState<IRecipeSearchDto>(defaultQuery);

    const fetchData = () => {
        get(filters);
    };

    const fetchDefault = () => {
        setFilters(defaultQuery);
        get(defaultQuery);
    };

    return (
        <div className="flex gap-4 flex-wrap grow">
            <div className="w-full lg:w-60">
                <Input
                    label="Nosaukums"
                    onChange={(event) => {
                        setFilters({
                            ...filters,
                            name: event.target.value,
                        });
                    }}
                    onEnter={fetchData}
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
                            setFilters({
                                ...filters,
                                durationMin: val[0],
                                durationMax: val[1],
                            });
                        }
                    }}
                />
            </div>
            <div className="w-full lg:w-60">
                <IngredientSelect
                    onIngredientChange={(newValues) => {
                        const ingredients = newValues.map(
                            (newValue) => newValue.original
                        );
                        setFilters({
                            ...filters,
                            ingredients,
                        });
                    }}
                    ingredients={filters.ingredients}
                />
            </div>
            <div className="w-full lg:w-60">
                <TagSelect
                    onTagChange={(newValues) => {
                        const tags = newValues.map(
                            (newValue) => newValue.original
                        );
                        setFilters({
                            ...filters,
                            tags,
                        });
                    }}
                    tags={filters.tags}
                />
            </div>
            <div className="flex gap-2">
                <ButtonFilled
                    className="uppercase font-bold h-fit mt-auto"
                    onClick={fetchData}
                >
                    Meklēt
                </ButtonFilled>
                <ButtonOutlined
                    className="uppercase font-bold h-fit mt-auto"
                    onClick={fetchDefault}
                >
                    Notīrīt
                </ButtonOutlined>
            </div>
        </div>
    );
};
