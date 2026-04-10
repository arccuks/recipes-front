import { useCallback, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { ensureFreshToken } from "../auth/TokenManager";
import { TOKEN_KEY } from "../constants/Keys";
import { IPriceComparison } from "../interfaces/IPriceComparison";

export const useIngredientPrices = () => {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
    const { refreshAuthToken } = useAuth();
    const [priceData, setPriceData] = useState<
        Record<number, IPriceComparison>
    >({});
    const [loadingIds, setLoadingIds] = useState<Set<number>>(new Set());

    const fetchPrice = useCallback(
        async (ingredientId: number): Promise<IPriceComparison | undefined> => {
            setLoadingIds((prev) => {
                if (prev.has(ingredientId)) return prev;
                const next = new Set(prev);
                next.add(ingredientId);
                return next;
            });

            try {
                const token = localStorage.getItem(TOKEN_KEY);
                const freshToken = await ensureFreshToken(
                    token,
                    refreshAuthToken,
                );
                if (!freshToken) return;

                const response = await fetch(
                    `${apiBaseUrl}/api/price-comparison/${ingredientId}`,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${freshToken}`,
                        },
                    },
                );
                if (!response.ok) return;

                const data = (await response.json()) as IPriceComparison;
                setPriceData((prev) => ({ ...prev, [ingredientId]: data }));
                return data;
            } catch {
                return;
            } finally {
                setLoadingIds((prev) => {
                    if (!prev.has(ingredientId)) return prev;
                    const next = new Set(prev);
                    next.delete(ingredientId);
                    return next;
                });
            }
        },
        [apiBaseUrl, refreshAuthToken],
    );

    return { priceData, loadingIds, fetchPrice };
};
