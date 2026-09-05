import {
    ArrowLeft,
    ArrowRight,
    ChevronLeft,
    ChevronRight,
    Launch,
    Maximize,
    StarFilled,
    TrashCan,
} from "@carbon/icons-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Classname } from "../../utils/Classname";
import { NO_IMAGE_PATH } from "../../utils/ImagePath";
import { ButtonBase } from "../buttons/ButtonBase";
import { ButtonCircle } from "../buttons/ButtonCircle";
import { ButtonLinkCircle } from "../buttons/ButtonLink";
import { FullscreenOverlay } from "../modal/FullscreenOverlay";

export interface ICarouselImage {
    /** Stable react key. */
    key: string;
    src: string;
    alt?: string;
    /** Full size link. Left out for browser only images - data URLs cannot be opened in a tab. */
    href?: string;
}

export interface IImageCarousel {
    images: ICarouselImage[];
    className?: string;
    /** Overrides viewport classes, e.g. a fixed height instead of the default 4:3 box. */
    viewportClassName?: string;
    emptyText?: string;
    showThumbnails?: boolean;
    showFullSizeLink?: boolean;
    /** Adds the expand control that opens the same carousel over the whole screen. */
    showFullscreen?: boolean;
    /** The viewport crops by default - the full screen viewer shows whole images instead. */
    imageFit?: "cover" | "contain";
    /** First visible image. Only read when the carousel mounts. */
    startIndex?: number;
    /** Puts the keyboard focus on the viewport, so arrow keys work right away. */
    autoFocus?: boolean;
    /** Providing it turns on the delete control for the visible image. */
    onRemove?: (index: number) => void;
    /** Providing it turns on the reorder controls for the visible image. */
    onMove?: (fromIndex: number, toIndex: number) => void;
    /** Reports every navigation, so another carousel can follow along. */
    onIndexChange?: (index: number) => void;
}

const SWIPE_THRESHOLD_PX = 40;

export const ImageCarousel = ({
    images,
    className,
    viewportClassName,
    emptyText = "Nav bilžu",
    showThumbnails = true,
    showFullSizeLink = true,
    showFullscreen = true,
    imageFit = "cover",
    startIndex = 0,
    autoFocus = false,
    onRemove,
    onMove,
    onIndexChange,
}: IImageCarousel) => {
    const [index, setIndex] = useState(() =>
        Math.min(Math.max(startIndex, 0), Math.max(images.length - 1, 0)),
    );
    const [dragDx, setDragDx] = useState(0);
    const [dragging, setDragging] = useState(false);
    const [fullscreen, setFullscreen] = useState(false);
    const dragStartX = useRef<number | null>(null);
    const swiped = useRef(false);
    const previousCount = useRef(images.length);
    const viewport = useRef<HTMLDivElement>(null);

    const lastIndex = Math.max(images.length - 1, 0);
    const editable = !!onRemove || !!onMove;

    useEffect(() => {
        const grew = images.length > previousCount.current;
        previousCount.current = images.length;

        // A freshly added image becomes the visible one, a removal keeps the index in range.
        setIndex((current) =>
            grew
                ? images.length - 1
                : Math.min(current, Math.max(images.length - 1, 0)),
        );
    }, [images.length]);

    useEffect(() => {
        if (autoFocus) {
            viewport.current?.focus();
        }
    }, [autoFocus]);

    const current = useMemo(
        () => images[Math.min(images.length - 1, index)],
        [images, index],
    );

    const goTo = (nextIndex: number) => {
        const target = Math.min(Math.max(nextIndex, 0), lastIndex);

        setIndex(target);
        onIndexChange?.(target);
    };

    const move = (offset: number) => {
        const target = index + offset;

        if (!onMove || target < 0 || target > lastIndex) {
            return;
        }

        onMove(index, target);
        setIndex(target);
    };

    const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
        swiped.current = false;

        if (
            images.length < 2 ||
            (event.pointerType === "mouse" && event.button !== 0)
        ) {
            return;
        }

        dragStartX.current = event.clientX;
        setDragging(true);
    };

    const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
        if (dragStartX.current === null) {
            return;
        }

        setDragDx(event.clientX - dragStartX.current);
    };

    const handlePointerEnd = () => {
        if (dragStartX.current === null) {
            return;
        }

        dragStartX.current = null;
        setDragging(false);
        setDragDx(0);

        if (Math.abs(dragDx) < SWIPE_THRESHOLD_PX) {
            return;
        }

        swiped.current = true;
        goTo(dragDx < 0 ? index + 1 : index - 1);
    };

    /** A finished swipe still fires a click - it must not reach a clickable parent. */
    const handleClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
        if (!swiped.current) {
            return;
        }

        swiped.current = false;
        event.stopPropagation();
        event.preventDefault();
    };

    /** Carousel controls stay inside the carousel, even when it sits in a clickable card. */
    const withoutBubbling =
        (handler: () => void) => (event: React.MouseEvent) => {
            event.stopPropagation();
            handler();
        };

    /** Keeps a press on an overlay control from turning into a swipe. */
    const stopDrag = (event: React.PointerEvent<HTMLElement>) => {
        event.stopPropagation();
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
            return;
        }

        event.preventDefault();
        goTo(event.key === "ArrowLeft" ? index - 1 : index + 1);
    };

    const wrapperClassname = new Classname("flex flex-col gap-2").add(className)
        .classname;

    const viewportClassname = new Classname(
        `relative w-full aspect-[4/3] overflow-hidden select-none touch-pan-y outline-none
        rounded-md border-2 border-(--color-input-border) bg-(--color-input-bg)
        focus-visible:border-(--color-input-focus)`,
    ).add(viewportClassName).classname;

    if (!images.length) {
        return (
            <div className={wrapperClassname}>
                <div className={viewportClassname}>
                    <img
                        src={NO_IMAGE_PATH}
                        alt={emptyText}
                        className="w-full h-full object-contain opacity-50"
                    />
                    {emptyText && (
                        <span className="absolute bottom-2 left-0 right-0 text-center text-xs text-(--color-text-secondary)">
                            {emptyText}
                        </span>
                    )}
                </div>
            </div>
        );
    }

    // The button base brings the radius, the cursor and the transition.
    const thumbnailClassname = (thumbnailIndex: number) =>
        new Classname("relative shrink-0 overflow-hidden border-2").add(
            thumbnailIndex === index
                ? "border-(--color-input-focus)"
                : "border-(--color-input-border) hover:border-(--color-text-secondary)",
        ).classname;

    return (
        <div className={wrapperClassname}>
            <div
                ref={viewport}
                className={viewportClassname}
                tabIndex={0}
                role="group"
                aria-roledescription="carousel"
                aria-label={`Bilde ${index + 1} no ${images.length}`}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerEnd}
                onPointerLeave={handlePointerEnd}
                onPointerCancel={handlePointerEnd}
                onClickCapture={handleClickCapture}
                onKeyDown={handleKeyDown}
            >
                <div
                    className={`flex h-full ${
                        dragging ? "" : "transition-transform duration-300 ease-out"
                    }`}
                    style={{
                        transform: `translateX(calc(${-index * 100}% + ${dragDx}px))`,
                    }}
                >
                    {images.map((image, imageIndex) => (
                        <img
                            key={image.key}
                            src={image.src}
                            alt={image.alt ?? `Bilde ${imageIndex + 1}`}
                            className={`w-full h-full shrink-0 ${
                                imageFit === "contain"
                                    ? "object-contain"
                                    : "object-cover"
                            }`}
                            draggable={false}
                            loading={imageIndex === 0 ? "eager" : "lazy"}
                        />
                    ))}
                </div>

                {images.length > 1 && (
                    <>
                        <ButtonCircle
                            className="absolute left-1 top-1/2 -translate-y-1/2"
                            tooltip={{ tooltip: "Iepriekšējā bilde" }}
                            disabled={index === 0}
                            onClick={withoutBubbling(() => goTo(index - 1))}
                            onPointerDown={stopDrag}
                        >
                            <ChevronLeft size={20} />
                        </ButtonCircle>
                        <ButtonCircle
                            className="absolute right-1 top-1/2 -translate-y-1/2"
                            tooltip={{ tooltip: "Nākamā bilde" }}
                            disabled={index === lastIndex}
                            onClick={withoutBubbling(() => goTo(index + 1))}
                            onPointerDown={stopDrag}
                        >
                            <ChevronRight size={20} />
                        </ButtonCircle>
                        <span className="absolute top-1 right-1 rounded-full bg-black/70 px-2 py-0.5 text-xs text-white">
                            {index + 1} / {images.length}
                        </span>
                    </>
                )}

                <div className="absolute bottom-1 right-1 flex items-center gap-1">
                    {showFullscreen && (
                        <ButtonCircle
                            tooltip={{ tooltip: "Skatīt pilnekrānā" }}
                            onPointerDown={stopDrag}
                            onClick={withoutBubbling(() => setFullscreen(true))}
                        >
                            <Maximize size={16} />
                        </ButtonCircle>
                    )}
                    {showFullSizeLink && current.href && (
                        <ButtonLinkCircle
                            href={current.href}
                            external
                            tooltip={{ tooltip: "Atvērt pilnā izmērā" }}
                            onPointerDown={stopDrag}
                            onClick={(event) => event.stopPropagation()}
                        >
                            <Launch size={16} />
                        </ButtonLinkCircle>
                    )}
                </div>
            </div>

            {showThumbnails && images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1 shrink-0">
                    {images.map((image, imageIndex) => (
                        <ButtonBase
                            key={image.key}
                            variant="bare"
                            size="none"
                            className={thumbnailClassname(imageIndex)}
                            tooltip={{
                                tooltip:
                                    imageIndex === 0
                                        ? "Galvenā bilde"
                                        : `Bilde ${imageIndex + 1}`,
                            }}
                            onClick={withoutBubbling(() => goTo(imageIndex))}
                        >
                            <img
                                src={image.src}
                                alt=""
                                className="w-14 h-14 object-cover block"
                                draggable={false}
                                loading="lazy"
                            />
                            {imageIndex === 0 && (
                                <span className="absolute top-0 left-0 bg-black/70 p-0.5 text-(--color-accent)">
                                    <StarFilled size={12} />
                                </span>
                            )}
                        </ButtonBase>
                    ))}
                </div>
            )}

            {editable && (
                <div className="flex items-center gap-2">
                    {onMove && (
                        <>
                            <ButtonCircle
                                tooltip={{ tooltip: "Pārvietot pa kreisi" }}
                                disabled={index === 0}
                                onClick={withoutBubbling(() => move(-1))}
                            >
                                <ArrowLeft size={16} />
                            </ButtonCircle>
                            <ButtonCircle
                                tooltip={{ tooltip: "Pārvietot pa labi" }}
                                disabled={index === lastIndex}
                                onClick={withoutBubbling(() => move(1))}
                            >
                                <ArrowRight size={16} />
                            </ButtonCircle>
                        </>
                    )}
                    <span className="text-xs text-(--color-text-secondary)">
                        {index === 0 ? "Galvenā bilde" : `${index + 1}. bilde`}
                    </span>
                    {onRemove && (
                        <ButtonCircle
                            className="ml-auto text-(--color-error)!"
                            tooltip={{ tooltip: "Dzēst bildi" }}
                            onClick={withoutBubbling(() => onRemove(index))}
                        >
                            <TrashCan size={16} />
                        </ButtonCircle>
                    )}
                </div>
            )}

            {/* Full screen is the same carousel again - whole images, and every control it has. */}
            {fullscreen && (
                <FullscreenOverlay onClose={() => setFullscreen(false)}>
                    <ImageCarousel
                        images={images}
                        className="grow min-h-0"
                        viewportClassName="grow min-h-0 aspect-auto rounded-none border-0 bg-transparent"
                        imageFit="contain"
                        startIndex={index}
                        autoFocus
                        showFullscreen={false}
                        showThumbnails={showThumbnails}
                        showFullSizeLink={showFullSizeLink}
                        onIndexChange={setIndex}
                    />
                </FullscreenOverlay>
            )}
        </div>
    );
};
