import { twMerge } from "tailwind-merge";
export class Classname {
    private classNames: Set<string>;

    constructor(initial?: string | string[]) {
        this.classNames = new Set(
            typeof initial === "string" ? [initial] : initial ?? []
        );
    }

    public add(className?: string, shouldAdd?: boolean): this {
        const shouldUse = arguments.length < 2 || shouldAdd;

        if (className?.trim() && shouldUse) {
            this.classNames.add(className.trim());
        }

        return this;
    }

    public get classname(): string {
        return twMerge(...Array.from(this.classNames));
    }
}
