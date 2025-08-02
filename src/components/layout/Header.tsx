import React from 'react';

const Header: React.FC<{ title: string }> = ({ title }) => {
    return (
        <header className="bg-gray-700 text-white p-4">
            <h1 className="text-xl">{title}</h1>
        </header>
    );
};

export default Header;