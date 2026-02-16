import React from 'react';
import Navbar from './Navbar';
import { useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
    const location = useLocation();

    // Check if we are on a page that should have centered content
    const isMainPage = ['/dashboard', '/upload'].includes(location.pathname);

    return (
        <div className="min-h-screen text-[#1f2937] font-sans selection:bg-blue-100 selection:text-blue-900"
            style={{
                background: 'linear-gradient(180deg, #eef5ff 0%, #ffffff 100%)',
                minHeight: '100vh'
            }}>
            <Navbar />
            <main className="pt-24 pb-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
