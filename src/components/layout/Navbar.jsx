import React from 'react';
import { NavLink } from 'react-router-dom';
import { Sparkles, Menu, X, Globe, LayoutDashboard, UploadCloud } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';

const Navbar = () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200/50 bg-white/80 backdrop-blur-md shadow-sm">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-20 items-center justify-between">
                    {/* Brand */}
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e3a8a] shadow-lg shadow-blue-200">
                            <Sparkles className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-2xl font-bold text-[#1e3a8a] tracking-tight">
                            Handwritten OCR AI
                        </span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        <div className="flex items-center space-x-1">
                            <NavLink
                                to="/"
                                className={({ isActive }) => cn(
                                    "px-4 py-2 rounded-xl text-sm font-bold transition-all",
                                    isActive ? "text-[#1e3a8a]" : "text-gray-600 hover:text-[#1e3a8a] hover:bg-gray-50"
                                )}
                            >
                                Home
                            </NavLink>
                            <NavLink
                                to="/dashboard"
                                className={({ isActive }) => cn(
                                    "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all",
                                    isActive ? "bg-[#1e3a8a] text-white shadow-md shadow-blue-100" : "text-gray-600 hover:bg-gray-50"
                                )}
                            >
                                <LayoutDashboard className="w-4 h-4" />
                                Dashboard
                            </NavLink>
                            <NavLink
                                to="/upload"
                                className={({ isActive }) => cn(
                                    "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all",
                                    isActive ? "bg-[#1e3a8a] text-white shadow-md shadow-blue-100" : "text-gray-600 hover:bg-gray-50"
                                )}
                            >
                                <UploadCloud className="w-4 h-4" />
                                Upload
                            </NavLink>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center rounded-xl p-2.5 text-gray-500 hover:bg-gray-100 transition-colors"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden border-t border-gray-100 bg-white shadow-xl"
                    >
                        <div className="space-y-1 px-4 pb-6 pt-4 flex flex-col">
                            <NavLink
                                to="/"
                                onClick={() => setIsOpen(false)}
                                className="block px-4 py-3 rounded-xl text-base font-bold text-gray-600 hover:bg-gray-50 hover:text-[#1e3a8a]"
                            >
                                Home
                            </NavLink>
                            <NavLink
                                to="/dashboard"
                                onClick={() => setIsOpen(false)}
                                className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-bold text-gray-600 hover:bg-gray-50 hover:text-[#1e3a8a]"
                            >
                                <LayoutDashboard className="w-5 h-5" />
                                Dashboard
                            </NavLink>
                            <NavLink
                                to="/upload"
                                onClick={() => setIsOpen(false)}
                                className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-bold text-gray-600 hover:bg-gray-50 hover:text-[#1e3a8a]"
                            >
                                <UploadCloud className="w-5 h-5" />
                                Upload
                            </NavLink>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
