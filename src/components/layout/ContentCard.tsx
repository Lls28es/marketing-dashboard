import React from 'react';

interface ContentCardProps {
    title: string;
    subtitle: string;
    children: React.ReactNode;
}

const ContentCard: React.FC<ContentCardProps> = ({ title, subtitle, children }) => {
    return (
        <div className="p-6 bg-white rounded-lg shadow-md mx-5">
            <h2 className="text-2xl font-bold mb-4">{title}</h2>
            <p className="mb-4 text-black">{subtitle}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {children}
            </div>
        </div>
    );
};

export default ContentCard;