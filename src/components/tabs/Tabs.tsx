import { ReactNode } from "react";
import { Tab } from "./Tab";

export interface ITabItem<T extends string = string> {
    id: T;
    label: string;
    icon?: ReactNode;
    disabled?: boolean;
    content: ReactNode;
}

export interface ITabs<T extends string = string> {
    tabs: ITabItem<T>[];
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
            <div className="relative border-b border-(--color-border)">
                <div className="flex">
                    {tabs.map((tab) => (
                        <Tab
                            key={tab.id}
                            label={tab.label}
                            icon={tab.icon}
                            disabled={tab.disabled}
                            isActive={activeTab === tab.id}
                            onClick={() => onTabChange(tab.id)}
                        />
                    ))}
                </div>
            </div>
            <div className="mt-6">{activeContent}</div>
        </div>
    );
};
