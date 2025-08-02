import React from 'react';
import Navbar from './Navbar';
import Header from './Header';

const Layout: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
    return (
        <div className="flex flex-col h-screen">
            <Navbar />
            <Header title={title} />
            <main className="flex-1 p-4">
                {children}
            </main>
        </div>
    );
};

export default Layout;