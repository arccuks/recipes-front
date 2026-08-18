import { IBaseModel } from "./IBaseModel";

export interface IRecipeImage extends IBaseModel {
    recipeId?: number;
    /** Path on the server, relative to the API host. Absent for a not yet uploaded image. */
    path?: string;
    sortOrder?: number;
    /** Base64 data URL of a freshly picked file. Only set on images that are not saved yet. */
    imageData?: string;
    /** Client side key for images that have no id yet. Ignored by the API. */
    uid?: string;
}
