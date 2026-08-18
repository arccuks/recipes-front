export const NO_IMAGE_PATH = "/No-Image-Placeholder.svg";

export interface IImageSource {
    path?: string;
    imageData?: string;
}

/**
 * Resolves the `src` of an image that is either already stored on the server (`path`)
 * or was just picked in the browser and is not uploaded yet (`imageData`).
 */
export interface IImageIdentity {
    id?: number | string;
    uid?: string;
}

/**
 * Stable react key for an image that may not have a server id yet. Prefixed so that a client side
 * index can never collide with a server id.
 */
export const imageKey = (image: IImageIdentity, index: number): string =>
    image.id !== undefined ? `id-${image.id}` : (image.uid ?? `index-${index}`);

export const resolveImageSrc = (image?: IImageSource): string | undefined => {
    if (image?.imageData) {
        return image.imageData;
    }

    if (image?.path) {
        return `${import.meta.env.VITE_API_BASE_URL}/${image.path}`;
    }

    return undefined;
};
