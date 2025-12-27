import React from 'react';

const Tabs = ({ activeTab, onTabChange }) => {
    const tabs = [
        { id: 'theory', label: 'Theory Questions' },
        { id: 'sql', label: 'SQL Questions' },
        { id: 'mongodb', label: 'MongoDB Questions' },
        { id: 'similarity', label: 'Similarity Ratio' },
        { id: 'mcq', label: 'Choices' },
    ];

    return (
        <div className="flex justify-center mb-10">
            <div className="flex p-1 bg-slate-900 rounded-xl border border-slate-800">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => onTabChange(tab.id)}
                        className={`
              relative px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300
              ${activeTab === tab.id
                                ? 'text-white shadow-lg'
                                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}
            `}
                    >
                        {activeTab === tab.id && (
                            <div className="absolute inset-0 bg-indigo-600 rounded-lg shadow-inner -z-10" />
                        )}
                        {tab.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Tabs;
