import React from 'react';
import { NavLink } from 'react-router-dom';
import { Upload, LayoutDashboard, Settings, HelpCircle, LogOut, ChevronRight, Sparkles } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { icon: Upload, label: 'Upload', path: '/upload' },
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: Settings, label: 'Settings', path: '/settings' },
        { icon: HelpCircle, label: 'Help & Support', path: '/help' },
    ];

    return (
        <aside className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col fixed left-0 top-0 z-40 shadow-sm">
            <div className="p-6">
                <div className="flex items-center gap-2 mb-8">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-bold text-gray-900">SmartScript</span>
                </div>

                <nav className="space-y-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.label}
                            to={item.path}
                            className={({ isActive }) => `
                                flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors group
                                ${isActive
                                    ? 'bg-indigo-50 text-indigo-600'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }
                            `}
                        >
                            {({ isActive }) => (
                                <>
                                    <div className="flex items-center gap-3">
                                        <item.icon className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
                                        {item.label}
                                    </div>
                                    {isActive && <ChevronRight className="w-4 h-4 text-indigo-400" />}
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>
            </div>

            <div className="mt-auto p-6 border-t border-gray-100">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100 mb-4">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">
                        JD
                    </div>
                    <div>
                        <div className="text-sm font-semibold text-gray-900">John Doe</div>
                        <div className="text-xs text-gray-500">Free Plan</div>
                    </div>
                </div>
                <button className="w-full flex items-center justify-center gap-2 text-gray-500 hover:text-red-500 text-sm font-medium transition-colors">
                    <LogOut className="w-4 h-4" /> Sign Out
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
