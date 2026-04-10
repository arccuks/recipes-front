export interface IPriceProduct {
    id: number;
    ingredientId: number;
    shop: string;
    externalId: string;
    title: string;
    brand: string;
    price: number;
    oldPrice: number | null;
    currency: string;
    comparativeUnit: string;
    comparativeUnitPrice: number;
    imageUrl: string;
    productUrl: string;
    fetchedAt: string;
}

export interface IShopComparison {
    cheapest: IPriceProduct;
    alternatives: IPriceProduct[];
}

export interface IPriceComparison {
    ingredientId: number;
    query: string;
    fetchedAt: string;
    fromCache: boolean;
    bestDeal: IPriceProduct | null;
    byShop: Record<string, IShopComparison>;
}
