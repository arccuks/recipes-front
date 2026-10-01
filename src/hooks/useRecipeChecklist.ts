import { RECIPE_CHECKLIST_KEY_PREFIX } from "@constants/Keys";
import { useState } from "react";

const CHECKLIST_LIFETIME_MS = 24 * 60 * 60 * 1000;

interface IStoredChecklist {
    checkedIds: number[];
    savedAt: number;
}

const readChecklist = (key: string): number[] => {
    try {
        const stored = localStorage.getItem(key);
        if (!stored) {
            return [];
        }

        const { checkedIds, savedAt }: IStoredChecklist = JSON.parse(stored);
        if (Date.now() - savedAt > CHECKLIST_LIFETIME_MS) {
            localStorage.removeItem(key);
            return [];
        }

        return checkedIds;
    } catch {
        return [];
    }
};

const writeChecklist = (key: string, checkedIds: number[]) => {
    try {
        if (!checkedIds.length) {
            localStorage.removeItem(key);
            return;
        }

        const stored: IStoredChecklist = { checkedIds, savedAt: Date.now() };
        localStorage.setItem(key, JSON.stringify(stored));
    } catch {
        return;
    }
};

export const useRecipeChecklist = (recipeId: string | number) => {
    const key = `${RECIPE_CHECKLIST_KEY_PREFIX}${recipeId}`;
    const [checkedIds, setCheckedIds] = useState(() => readChecklist(key));

    const save = (nextCheckedIds: number[]) => {
        setCheckedIds(nextCheckedIds);
        writeChecklist(key, nextCheckedIds);
    };

    const toggle = (ingredientId: number) => {
        save(
            checkedIds.includes(ingredientId)
                ? checkedIds.filter((id) => id !== ingredientId)
                : [...checkedIds, ingredientId],
        );
    };

    const reset = () => save([]);

    return { checkedIds, toggle, reset };
};
