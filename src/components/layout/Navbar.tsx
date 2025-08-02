import React from 'react';
import Link from 'next/link';

const Navbar: React.FC = () => {
    return (
        <nav className="bg-gray-800 text-white p-4">
            <ul className="flex space-x-4">
                <li>
                    <Link href="/dashboard">Dashboard</Link>
                </li>
                <li>
                    <Link href="/campaigns">Campaigns</Link>
                </li>
                <li>
                    <Link href="/performance">Performance</Link>
                </li>
                <li>
                    <Link href="/demographics">Demographics</Link>
                </li>
                <li>
                    <Link href="/trends">Trends</Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;