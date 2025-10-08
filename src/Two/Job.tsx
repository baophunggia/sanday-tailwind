import type { ReactNode } from "react";

export interface JobProps {
    title: string;
    icon: ReactNode;
    bgClass: string;
}

export const Job: React.FC<JobProps> = ({ title, icon, bgClass }) => {
    return (
        <div className={`flex aspect-square flex-col items-center gap-2 p-3 ${bgClass} rounded-lg p-4`}>
            {icon}
            <p className="pt-2 font-poppins">{title}</p>
        </div>
    );
}
