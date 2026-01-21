import { DragEvent, useState } from "react";
import { toast } from "react-toastify";
import { Classname } from "../../utils/Classname";
import { Label } from "../label/Label";

export interface IFileUploader {
    handleFile: (file: File) => Promise<void>;
    releaseText?: string;
    placeholderText?: string;
    disabled?: boolean;
}

export const FileUploader = ({
    handleFile,
    releaseText = "Atlaid lai augšuplādētu",
    placeholderText = "Velc un nomet failu šeit vai Spied lai izvēlētos",
    disabled,
}: IFileUploader) => {
    const [isDragging, setIsDragging] = useState(false);

    const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();

        if (disabled) {
            return;
        }

        setIsDragging(true);
    };

    const handleDragLeave = () => {
        if (disabled) {
            return;
        }

        setIsDragging(false);
    };

    const validFileSize = (file: File): boolean => {
        const MAX_SIZE_MB = 10;
        if (file.size > MAX_SIZE_MB * 1024 * 1024) {
            toast.error(`Fails ir pārāks liels! Atļauti ${MAX_SIZE_MB}MB`);
            return false;
        }

        return true;
    };

    const processFile = async (file?: File) => {
        if (!file) {
            toast.error(`Nederīgs fails!`);
            return false;
        }

        if (validFileSize(file)) {
            await handleFile(file);
        }
    };

    const handleDrop = async (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();

        if (disabled) {
            return;
        }

        setIsDragging(false);
        await processFile(event.dataTransfer.files[0]);
    };

    const handleFileChange = async (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        await processFile(event.target.files?.[0]);
    };

    const doFileInputClick = () => {
        if (disabled) {
            return;
        }

        const hiddenFileInput =
            document.querySelector<HTMLInputElement>("#fileInput");
        hiddenFileInput?.click();
    };

    const cn = new Classname();
    cn.add(
        `border-2 border-dashed border-[var(--color-input-border)] 
        rounded-md text-center grow content-center  bg-[var(--color-input-bg)] p-1`
    );
    cn.add(
        "bg-[var(--color-input-bg-hover)] border-[var(--color-input-focus)]",
        isDragging
    );
    cn.add(
        "cursor-not-allowed bg-[var(--color-input-bg-disabled)] text-[var(--color-text-disabled)]",
        !!disabled
    );
    cn.add(
        "cursor-pointer hover:bg-[var(--color-input-bg-hover)] text-[var(--color-text-primary)]",
        !disabled
    );

    return (
        <div
            className={cn.classname}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={doFileInputClick}
        >
            <input
                type="file"
                onChange={handleFileChange}
                className="hidden"
                id="fileInput"
                disabled={disabled}
            />
            <Label
                htmlFor="fileInput"
                className={`cursor-pointer ${
                    disabled &&
                    "text-[var(--color-text-disabled)] cursor-not-allowed"
                }`}
                label={isDragging ? releaseText : placeholderText}
            />
        </div>
    );
};
