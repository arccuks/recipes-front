import { ReactNode } from "react";

export interface ITab<T extends string = string> {
    id: T;
    label: string;
    icon?: ReactNode;
    disabled?: boolean;
    content: ReactNode;
}

export interface ITabs<T extends string = string> {
    tabs: ITab<T>[];
    activeTab: T;
    onTabChange: (tab: T) => void;
    className?: string;
}

export const Tabs = <T extends string = string>({
    tabs,
    activeTab,
    onTabChange,
    className = "",
}: ITabs<T>) => {
    const activeContent = tabs.find((tab) => tab.id === activeTab)?.content;

    return (
        <div className={className}>
            <div className="flex space-x-2 border-b border-(--color-border) pb-4">
                {tabs.map((tab) => {
                    const isActive = activeTab === tab.id;

                    return (
                        <button
                            key={tab.id}
                            onClick={() => !tab.disabled && onTabChange(tab.id)}
                            disabled={tab.disabled}
                            className={`
                                flex items-center gap-2 px-4 py-2 rounded-lg font-medium
                                transition-colors cursor-pointer
                                ${isActive
                                    ? "bg-(--color-accent) text-white"
                                    : "text-(--color-text-secondary) hover:bg-(--color-surface-alt) hover:text-(--color-text-primary)"
                                }
                                ${tab.disabled ? "opacity-50 cursor-not-allowed" : ""}
                            `}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    );
                })}
            </div>
            <div className="mt-6">{activeContent}</div>
        </div>
    );
};
