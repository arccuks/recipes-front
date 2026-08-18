import { FileUploader } from "@components/file-upload/FileUploader";
import { ICarouselImage, ImageCarousel } from "@components/image/ImageCarousel";
import { IRecipeImage } from "@interfaces/IRecipeImage";
import { toast } from "react-toastify";
import {
    imageKey,
    NO_IMAGE_PATH,
    resolveImageSrc,
} from "../../../utils/ImagePath";

/** Kept in sync with MAX_RECIPE_IMAGES on the API. */
export const MAX_RECIPE_IMAGES = 10;

export interface IRecipeImages {
    images: IRecipeImage[];
    onChange: (images: IRecipeImage[]) => void;
    disabled?: boolean;
}

let newImageCounter = 0;

/** React key for an image that has no server id yet. */
const nextUid = () => `new-${Date.now()}-${newImageCounter++}`;

const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
    });
};

export const RecipeImages = ({
    images,
    onChange,
    disabled,
}: IRecipeImages) => {
    const carouselImages: ICarouselImage[] = images.map((image, index) => ({
        key: imageKey(image, index),
        src: resolveImageSrc(image) ?? NO_IMAGE_PATH,
        alt: `Receptes bilde ${index + 1}`,
        href: image.path ? resolveImageSrc({ path: image.path }) : undefined,
    }));

    // The array order is what the API stores as sortOrder, so reordering is all it takes.
    const moveImage = (fromIndex: number, toIndex: number) => {
        const reordered = [...images];
        const [moved] = reordered.splice(fromIndex, 1);
        reordered.splice(toIndex, 0, moved);

        onChange(reordered);
    };

    const removeImage = (index: number) => {
        onChange(images.filter((_image, imageIndex) => imageIndex !== index));
    };

    const addFiles = async (files: File[]) => {
        const availableSlots = MAX_RECIPE_IMAGES - images.length;

        if (availableSlots <= 0) {
            toast.error(
                `Vienai receptei var pievienot ne vairāk kā ${MAX_RECIPE_IMAGES} bildes`,
            );
            return;
        }

        const acceptedFiles = files.slice(0, availableSlots);

        if (acceptedFiles.length < files.length) {
            toast.warning(
                `Pievienotas ${acceptedFiles.length} bildes - limits ir ${MAX_RECIPE_IMAGES}`,
            );
        }

        try {
            const addedImages = await Promise.all(
                acceptedFiles.map(async (file) => ({
                    uid: nextUid(),
                    imageData: await convertFileToBase64(file),
                })),
            );

            onChange([...images, ...addedImages]);
        } catch {
            toast.error("Neizdevās nolasīt bildi");
        }
    };

    return (
        <div className="flex flex-col lg:flex-row gap-4">
            <ImageCarousel
                images={carouselImages}
                className="w-full lg:w-80 lg:shrink-0"
                onRemove={disabled ? undefined : removeImage}
                onMove={disabled ? undefined : moveImage}
            />
            {!disabled && (
                <div className="flex flex-col gap-1 grow">
                    <FileUploader
                        handleFiles={addFiles}
                        multiple
                        accept="image/*"
                        placeholderText="Velc un nomet bildes šeit vai Spied lai izvēlētos"
                        releaseText="Atlaid lai pievienotu bildes"
                    />
                    <span className="text-xs text-(--color-text-secondary) text-center">
                        {images.length} / {MAX_RECIPE_IMAGES} bildes. Pirmā bilde
                        ir galvenā.
                    </span>
                </div>
            )}
        </div>
    );
};
