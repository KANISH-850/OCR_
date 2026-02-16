import React from 'react';
import { motion } from 'framer-motion';

const StatsCard = ({ title, value, subtext, icon: Icon, color }) => {
    return (
        <motion.div
            whileHover={{ y: -2 }}
            className="bg-[#0f0f13] border border-white/10 p-5 rounded-2xl relative overflow-hidden group"
        >
            <div className={`absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity ${color}`}>
                <Icon className="w-24 h-24 -mr-4 -mt-4 transform rotate-12" />
            </div>

            <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                    <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">{title}</p>
                    <div className={`p-2 rounded-lg bg-white/5 ${color} bg-opacity-10`}>
                        <Icon className="w-5 h-5" />
                    </div>
                </div>
                <h4 className="text-3xl font-bold text-white mb-1">{value}</h4>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                    {subtext}
                </p>
            </div>
        </motion.div>
    );
};

export default StatsCard;
