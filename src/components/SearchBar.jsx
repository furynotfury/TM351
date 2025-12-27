import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ value, onChange }) => {
    return (
        <div className="relative max-w-md mx-auto mb-8 group">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full blur opacity-25 group-hover:opacity-40 transition duration-300" />
            <div className="relative flex items-center bg-slate-900 border border-slate-700 rounded-full px-4 py-3 shadow-2xl ring-1 ring-white/10 focus-within:ring-indigo-500/50">
                <Search className="text-slate-400 w-5 h-5 ml-1" />
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="Search questions..."
                    className="w-full bg-transparent border-none focus:outline-none text-slate-200 placeholder-slate-500 px-3"
                />
            </div>
        </div>
    );
};

export default SearchBar;
