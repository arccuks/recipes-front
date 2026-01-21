import { ReactNode } from "react";

export interface IForm<T> {
    item: T;
    setItem: (value: React.SetStateAction<T | undefined>) => void;
    action: () => Promise<boolean>;
    header: ReactNode;
    disabledInputs?: boolean;
}
