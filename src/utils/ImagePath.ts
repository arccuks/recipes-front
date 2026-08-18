export const NO_IMAGE_PATH = "/No-Image-Placeholder.svg";

export interface IImageSource {
    path?: string;
    imageData?: string;
}

/**
 * Resolves the `src` of an image that is either already stored on the server (`path`)
 * or was just picked in the browser and is not uploaded yet (`imageData`).
 */
export const resolveImageSrc = (image?: IImageSource): string | undefined => {
    if (image?.imageData) {
        return image.imageData;
    }

    if (image?.path) {
        return `${import.meta.env.VITE_API_BASE_URL}/${image.path}`;
    }

    return undefined;
};
