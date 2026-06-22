import {
    ChangeEvent,
    Fragment,
    ReactNode,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import { MultiValue } from "react-select";
import { toast } from "react-toastify";
import { useApi } from "../../hooks/useApi";
import { useIngredientPrices } from "../../hooks/useIngredientPrices";
import { useRequestBuilder } from "../../hooks/useRequestBuilder";
import { IIngredient } from "../../interfaces/IIngredient";
import {
    IPriceComparison,
    IPriceProduct,
} from "../../interfaces/IPriceComparison";
import { IRecipeIngredient } from "../../interfaces/IRecipeIngredient";
import {
    ChevronDown,
    ChevronRight,
    Close,
    Renew,
} from "@carbon/icons-react";
import { ButtonFilled } from "../buttons/ButtonFilled";
import { BaseMultiSelect, IMultiValueOption } from "./BaseMultiSelect";
import "./RecipeIngredientSelect.css";

export interface IRecipeIngredientSelect {
    recipeIngredients: IRecipeIngredient[];
    onAmountChange: (
        event: React.ChangeEvent<HTMLInputElement>,
        newRecipeIngredient: IRecipeIngredient,
    ) => void;
    onUomChange: (
        event: React.ChangeEvent<HTMLInputElement>,
        newRecipeIngredient: IRecipeIngredient,
    ) => void;
    onIngredientChange: (
        newValues: MultiValue<IMultiValueOption<IIngredient>>,
    ) => void;
    onIngredientAmountChange?: (newAmount: number, originalAmount: number) => void;
    scale?: number;
    disabled?: boolean;
    scaleMode?: boolean;
    defaultShowPrices?: boolean;
}

const isToday = (dateStr: string) => {
    const d = new Date(dateStr);
    const now = new Date();
    return (
        d.getFullYear() === now.getFullYear() &&
        d.getMonth() === now.getMonth() &&
        d.getDate() === now.getDate()
    );
};

const formatPrice = (price: number, currency = "EUR") =>
    `${price.toFixed(2)} ${currency === "EUR" ? "€" : currency}`;

const RecipeIngredientSelect = ({
    onAmountChange,
    onUomChange,
    onIngredientChange,
    onIngredientAmountChange,
    recipeIngredients,
    scale = 1,
    disabled,
    scaleMode,
    defaultShowPrices = true,
}: IRecipeIngredientSelect) => {
    const [input, setInput] = useState<undefined | string>("");
    const [draftAmounts, setDraftAmounts] = useState<Record<number, { value: string; atScale: number }>>({});
    const [showPrices, setShowPrices] = useState(defaultShowPrices);
    const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set());
    const [ownedIds, setOwnedIds] = useState<Set<number>>(new Set());
    const { post, isErrorResponse } = useRequestBuilder();
    const { post: get, data } = useApi<IIngredient, IIngredient>({
        endpoint: "ingredient",
    });
    const { priceData, loadingIds, fetchPrice } = useIngredientPrices();
    const requestedRef = useRef<Set<number>>(new Set());

    useEffect(() => {
        get();
    }, [get]);

    useEffect(() => {
        recipeIngredients.forEach((ri) => {
            if (
                ri.ingredientId &&
                !requestedRef.current.has(ri.ingredientId)
            ) {
                requestedRef.current.add(ri.ingredientId);
                fetchPrice(ri.ingredientId);
            }
        });
    }, [recipeIngredients, fetchPrice]);

    const toOption = (ingredients: IIngredient[]) => {
        return ingredients.map((ingredient) => ({
            label: ingredient.name,
            value: ingredient.id!,
            original: ingredient,
        }));
    };

    const values = recipeIngredients.map((ri) => ri.ingredient!);

    const onRemoveIngredient = (ingredientId: string | number) => {
        const remaining = values.filter((v) => v.id !== ingredientId);
        onIngredientChange(toOption(remaining));
    };

    const onAddButtonClick = async () => {
        if (!input) {
            return;
        }

        const newIngredient = {
            name: input,
        };

        const ingredient = await post<IIngredient>({
            url: "ingredient/create",
            body: JSON.stringify(newIngredient),
        });
        if (isErrorResponse(ingredient)) {
            toast.error(ingredient.message);
            return;
        }
        if (!ingredient) {
            toast.error("Neparedzēta kļūda ātri pievienojot sastāvdaļu!");
            return;
        }

        toast.success(`Veiksmīgi pievienota sastāvdaļa - "${input}"`);

        data.push(ingredient);
        onIngredientChange([...toOption(values), ...toOption([ingredient])]);
        setInput("");
    };

    const noOptionsElement = (): ReactNode => {
        return (
            <span className="flex gap-3 items-center ">
                <span className="text-sm text-(--color-text-primary)">
                    Nekas netika atrasts
                </span>
                <ButtonFilled onClick={onAddButtonClick}>
                    Pievienot
                </ButtonFilled>
            </span>
        );
    };

    const onInputChange = (newInput: string) => {
        setInput(newInput);
    };

    const toggleExpand = (ingredientId: number) => {
        setExpandedIds((prev) => {
            const next = new Set(prev);
            if (next.has(ingredientId)) {
                next.delete(ingredientId);
            } else {
                next.add(ingredientId);
            }
            return next;
        });
    };

    const toggleOwned = (ingredientId: number) => {
        setOwnedIds((prev) => {
            const next = new Set(prev);
            if (next.has(ingredientId)) {
                next.delete(ingredientId);
            } else {
                next.add(ingredientId);
            }
            return next;
        });
    };

    const onSync = (ingredientId: number) => {
        const existing = priceData[ingredientId];
        if (existing && isToday(existing.fetchedAt)) return;
        fetchPrice(ingredientId);
    };

    const shopSummary = useMemo(() => {
        const wins: Record<string, number> = {};
        const totals: Record<string, number> = {};
        const missing: Record<string, number> = {};
        let counted = 0;
        const needed = recipeIngredients.filter(
            (ri) => !ownedIds.has(ri.ingredientId),
        );
        const allShops = new Set<string>();
        needed.forEach((ri) => {
            const comparison = priceData[ri.ingredientId];
            if (!comparison) return;
            Object.keys(comparison.byShop).forEach((s) => allShops.add(s));
        });

        needed.forEach((ri) => {
            const comparison = priceData[ri.ingredientId];
            if (!comparison) return;
            if (comparison.bestDeal) {
                wins[comparison.bestDeal.shop] =
                    (wins[comparison.bestDeal.shop] || 0) + 1;
                counted += 1;
            }
            allShops.forEach((shop) => {
                const shopData = comparison.byShop[shop];
                if (shopData?.cheapest) {
                    totals[shop] =
                        (totals[shop] || 0) + shopData.cheapest.price;
                } else {
                    missing[shop] = (missing[shop] || 0) + 1;
                }
            });
        });

        return {
            wins,
            counted,
            totals,
            missing,
            needed: needed.length,
            shops: Array.from(allShops),
        };
    }, [recipeIngredients, priceData, ownedIds]);

    const hasAnyPriceData = Object.keys(priceData).length > 0;

    return (
        <BaseMultiSelect<IIngredient>
            label="Receptes sastāvdaļas"
            options={toOption(data)}
            value={toOption(values)}
            onChange={onIngredientChange}
            className="container flat"
            disabled={disabled}
            noOptionsElement={noOptionsElement}
            onInputChange={onInputChange}
            input={input}
        >
            <div className="recipe-ingredient-form bg-(--color-surface-alt)">
                {!recipeIngredients?.length && (
                    <div className="info">Nav izvēlētas sastāvdaļas</div>
                )}
                {recipeIngredients.length > 0 && (
                    <>
                        <div className="price-toggle-row">
                            <label className="price-toggle-label">
                                <input
                                    type="checkbox"
                                    checked={showPrices}
                                    onChange={(e) => setShowPrices(e.target.checked)}
                                />
                                Rādīt cenas
                            </label>
                        </div>
                        {showPrices && hasAnyPriceData && shopSummary.needed > 0 && (
                            <div className="price-summary-strip">
                                <div className="price-summary-row">
                                    <span className="price-summary-label">
                                        Lētākie piedāvājumi
                                        {ownedIds.size > 0 &&
                                            ` (${shopSummary.needed} no ${recipeIngredients.length})`}
                                        :
                                    </span>
                                    {shopSummary.counted > 0 &&
                                        Object.entries(shopSummary.wins)
                                            .sort((a, b) => b[1] - a[1])
                                            .map(([shop, count]) => (
                                                <span
                                                    key={shop}
                                                    className="price-summary-chip"
                                                >
                                                    <strong>{shop}</strong>{" "}
                                                    lētāks {count}/
                                                    {shopSummary.counted}
                                                </span>
                                            ))}
                                </div>
                                {shopSummary.shops.length > 0 && (
                                    <div className="price-summary-row">
                                        <span className="price-summary-label">
                                            Kopējā cena pa veikaliem:
                                        </span>
                                        {shopSummary.shops
                                            .slice()
                                            .sort(
                                                (a, b) =>
                                                    (shopSummary.totals[a] ||
                                                        Infinity) -
                                                    (shopSummary.totals[b] ||
                                                        Infinity),
                                            )
                                            .map((shop, idx) => {
                                                const total =
                                                    shopSummary.totals[shop];
                                                const missingCount =
                                                    shopSummary.missing[
                                                        shop
                                                    ] || 0;
                                                const isCheapest = idx === 0;
                                                return (
                                                    <span
                                                        key={shop}
                                                        className={`price-summary-chip total${isCheapest ? " cheapest" : ""}`}
                                                    >
                                                        <strong>{shop}</strong>{" "}
                                                        {total !== undefined
                                                            ? `${total.toFixed(2)} €`
                                                            : "—"}
                                                        {missingCount > 0 && (
                                                            <span className="missing-note">
                                                                {" "}
                                                                (trūkst{" "}
                                                                {missingCount})
                                                            </span>
                                                        )}
                                                    </span>
                                                );
                                            })}
                                    </div>
                                )}
                            </div>
                        )}
                        <div className="overflow-x-auto">
                        <table className="recipe-ingredient-table">
                            <thead>
                                <tr>
                                    <th className="own-col" title="Jau ir">
                                        ✓
                                    </th>
                                    {showPrices && <th className="expand-col"></th>}
                                    <th>Sastāvdaļa</th>
                                    <th>Daudzums</th>
                                    <th>Mērvienība</th>
                                    {showPrices && <th>Labākais piedāvājums</th>}
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {recipeIngredients.map((recipeIngredient) => {
                                    const comparison =
                                        priceData[
                                            recipeIngredient.ingredientId
                                        ];
                                    const isExpanded = expandedIds.has(
                                        recipeIngredient.ingredientId,
                                    );
                                    const isLoading = loadingIds.has(
                                        recipeIngredient.ingredientId,
                                    );
                                    const canSync =
                                        !comparison ||
                                        !isToday(comparison.fetchedAt);
                                    const isOwned = ownedIds.has(
                                        recipeIngredient.ingredientId,
                                    );
                                    const colSpan = showPrices ? 7 : 5;

                                    return (
                                        <Fragment
                                            key={
                                                recipeIngredient.ingredientId
                                            }
                                        >
                                            <tr
                                                className={
                                                    isOwned ? "owned-row" : ""
                                                }
                                            >
                                                <td className="own-col">
                                                    <input
                                                        type="checkbox"
                                                        className="own-checkbox"
                                                        checked={isOwned}
                                                        onChange={() =>
                                                            toggleOwned(
                                                                recipeIngredient.ingredientId,
                                                            )
                                                        }
                                                        title="Jau ir, nav jāpērk"
                                                    />
                                                </td>
                                                {showPrices && (
                                                <td className="expand-col">
                                                    {comparison && (
                                                        <button
                                                            type="button"
                                                            className="expand-btn"
                                                            onClick={() =>
                                                                toggleExpand(
                                                                    recipeIngredient.ingredientId,
                                                                )
                                                            }
                                                            title={
                                                                isExpanded
                                                                    ? "Aizvērt"
                                                                    : "Parādīt cenas pa veikaliem"
                                                            }
                                                        >
                                                            {isExpanded ? (
                                                                <ChevronDown
                                                                    size={16}
                                                                />
                                                            ) : (
                                                                <ChevronRight
                                                                    size={16}
                                                                />
                                                            )}
                                                        </button>
                                                    )}
                                                </td>
                                                )}
                                                <td className="ingredient-name">
                                                    {
                                                        recipeIngredient
                                                            .ingredient?.name
                                                    }
                                                </td>
                                                <td>
                                                    <input
                                                        type="number"
                                                        className="table-input"
                                                        onChange={(event: ChangeEvent<HTMLInputElement>) => {
                                                            if (scaleMode) {
                                                                setDraftAmounts(prev => ({
                                                                    ...prev,
                                                                    [recipeIngredient.ingredientId]: { value: event.target.value, atScale: scale },
                                                                }));
                                                            } else {
                                                                onAmountChange(event, recipeIngredient);
                                                            }
                                                        }}
                                                        onBlur={() => {
                                                            if (scaleMode && onIngredientAmountChange) {
                                                                const draft = draftAmounts[recipeIngredient.ingredientId];
                                                                if (draft !== undefined) {
                                                                    const newAmount = Number(draft.value) || 0;
                                                                    if (newAmount > 0 && recipeIngredient.amount > 0) {
                                                                        onIngredientAmountChange(newAmount, recipeIngredient.amount);
                                                                    }
                                                                    setDraftAmounts(prev => {
                                                                        const next = { ...prev };
                                                                        delete next[recipeIngredient.ingredientId];
                                                                        return next;
                                                                    });
                                                                }
                                                            }
                                                        }}
                                                        onKeyDown={(event) => {
                                                            if (scaleMode && event.key === 'Enter') {
                                                                event.currentTarget.blur();
                                                            }
                                                        }}
                                                        value={(() => {
                                                            const draft = draftAmounts[recipeIngredient.ingredientId];
                                                            return scaleMode && draft?.atScale === scale
                                                                ? draft.value
                                                                : recipeIngredient.amount * scale;
                                                        })()}
                                                        disabled={scaleMode ? false : disabled}
                                                    />
                                                </td>
                                                <td>
                                                    <input
                                                        className="table-input"
                                                        onChange={(
                                                            event: ChangeEvent<HTMLInputElement>,
                                                        ) => {
                                                            onUomChange(
                                                                event,
                                                                recipeIngredient,
                                                            );
                                                        }}
                                                        value={
                                                            recipeIngredient.uom
                                                        }
                                                        disabled={disabled}
                                                    />
                                                </td>
                                                {showPrices && (
                                                <td className="best-deal-cell">
                                                    {isLoading &&
                                                        !comparison && (
                                                            <span className="price-loading">
                                                                Ielādē...
                                                            </span>
                                                        )}
                                                    {!isLoading &&
                                                        !comparison && (
                                                            <span className="price-empty">
                                                                —
                                                            </span>
                                                        )}
                                                    {comparison?.bestDeal && (
                                                        <BestDealBadge
                                                            product={
                                                                comparison.bestDeal
                                                            }
                                                        />
                                                    )}
                                                    {comparison &&
                                                        !comparison.bestDeal && (
                                                            <span className="price-empty">
                                                                Nav datu
                                                            </span>
                                                        )}
                                                </td>
                                                )}
                                                <td className="action-col">
                                                    {showPrices && (
                                                    <button
                                                        type="button"
                                                        className="sync-btn"
                                                        onClick={() =>
                                                            onSync(
                                                                recipeIngredient.ingredientId,
                                                            )
                                                        }
                                                        disabled={
                                                            isLoading ||
                                                            !canSync
                                                        }
                                                        title={
                                                            !canSync
                                                                ? "Atjaunināts šodien"
                                                                : "Pārbaudīt cenas"
                                                        }
                                                    >
                                                        <Renew
                                                            size={16}
                                                            className={
                                                                isLoading
                                                                    ? "spinning"
                                                                    : ""
                                                            }
                                                        />
                                                    </button>
                                                    )}
                                                    {!disabled && (
                                                        <button
                                                            type="button"
                                                            className="remove-btn"
                                                            onClick={() =>
                                                                onRemoveIngredient(
                                                                    recipeIngredient.ingredientId,
                                                                )
                                                            }
                                                        >
                                                            <Close size={16} />
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                            {showPrices && isExpanded && comparison && (
                                                <tr className="expanded-row">
                                                    <td colSpan={colSpan}>
                                                        <ShopComparisonPanel
                                                            comparison={
                                                                comparison
                                                            }
                                                        />
                                                    </td>
                                                </tr>
                                            )}
                                        </Fragment>
                                    );
                                })}
                            </tbody>
                        </table>
                        </div>
                    </>
                )}
            </div>
        </BaseMultiSelect>
    );
};

const BestDealBadge = ({ product }: { product: IPriceProduct }) => {
    const hasDiscount =
        product.oldPrice !== null && product.oldPrice > product.price;
    return (
        <a
            href={product.productUrl}
            target="_blank"
            rel="noreferrer"
            className="best-deal-badge"
            onClick={(e) => e.stopPropagation()}
        >
            <span className="best-deal-shop">{product.shop}</span>
            <span className="best-deal-price">
                {formatPrice(product.price, product.currency)}
            </span>
            {hasDiscount && (
                <span className="best-deal-old">
                    {formatPrice(product.oldPrice!, product.currency)}
                </span>
            )}
            <span className="best-deal-unit">
                {formatPrice(
                    product.comparativeUnitPrice,
                    product.currency,
                )}
                /{product.comparativeUnit}
            </span>
        </a>
    );
};

const ShopComparisonPanel = ({
    comparison,
}: {
    comparison: IPriceComparison;
}) => {
    const bestShop = comparison.bestDeal?.shop;
    const shops = Object.entries(comparison.byShop);
    return (
        <div className="shop-comparison-panel">
            {shops.map(([shopName, shopData]) => {
                const all = [
                    ...(shopData.cheapest ? [shopData.cheapest] : []),
                    ...(shopData.alternatives ?? []),
                ];
                if (all.length === 0) return null;
                const prices = all.map((p) => p.price);
                const min = Math.min(...prices);
                const max = Math.max(...prices);
                const discountCount = all.filter(
                    (p) => p.oldPrice !== null && p.oldPrice > p.price,
                ).length;
                const isWinner = shopName === bestShop;
                const cheapest = shopData.cheapest ?? all[0];

                return (
                    <div
                        key={shopName}
                        className={`shop-column${isWinner ? " winner" : ""}`}
                    >
                        <div className="shop-header">
                            <div className="shop-name">
                                {shopName}
                                {isWinner && (
                                    <span className="winner-tag">
                                        Lētākais
                                    </span>
                                )}
                            </div>
                            <div className="shop-stats">
                                <div>
                                    <span className="stat-label">
                                        Lētākais
                                    </span>
                                    <span className="stat-value">
                                        {formatPrice(
                                            cheapest.price,
                                            cheapest.currency,
                                        )}{" "}
                                        (
                                        {formatPrice(
                                            cheapest.comparativeUnitPrice,
                                            cheapest.currency,
                                        )}
                                        /{cheapest.comparativeUnit})
                                    </span>
                                </div>
                                <div>
                                    <span className="stat-label">
                                        Produkti
                                    </span>
                                    <span className="stat-value">
                                        {all.length}
                                    </span>
                                </div>
                                <div>
                                    <span className="stat-label">
                                        Diapazons
                                    </span>
                                    <span className="stat-value">
                                        {formatPrice(
                                            min,
                                            cheapest.currency,
                                        )}{" "}
                                        –{" "}
                                        {formatPrice(
                                            max,
                                            cheapest.currency,
                                        )}
                                    </span>
                                </div>
                                <div>
                                    <span className="stat-label">
                                        Akcijas
                                    </span>
                                    <span className="stat-value">
                                        {discountCount}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="shop-products">
                            {all
                                .slice()
                                .sort(
                                    (a, b) =>
                                        a.comparativeUnitPrice -
                                        b.comparativeUnitPrice,
                                )
                                .map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        isCheapest={
                                            product.id === cheapest.id
                                        }
                                    />
                                ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

const ProductCard = ({
    product,
    isCheapest,
}: {
    product: IPriceProduct;
    isCheapest: boolean;
}) => {
    const hasDiscount =
        product.oldPrice !== null && product.oldPrice > product.price;
    return (
        <a
            href={product.productUrl}
            target="_blank"
            rel="noreferrer"
            className={`product-card${isCheapest ? " cheapest" : ""}`}
        >
            {product.imageUrl && (
                <img
                    src={product.imageUrl}
                    alt={product.title}
                    className="product-thumb"
                    loading="lazy"
                />
            )}
            <div className="product-info">
                <div className="product-title" title={product.title}>
                    {product.title}
                </div>
                <div className="product-prices">
                    <span className="product-price">
                        {formatPrice(product.price, product.currency)}
                    </span>
                    {hasDiscount && (
                        <span className="product-old-price">
                            {formatPrice(
                                product.oldPrice!,
                                product.currency,
                            )}
                        </span>
                    )}
                    <span className="product-unit-price">
                        {formatPrice(
                            product.comparativeUnitPrice,
                            product.currency,
                        )}
                        /{product.comparativeUnit}
                    </span>
                </div>
            </div>
        </a>
    );
};

export default RecipeIngredientSelect;
