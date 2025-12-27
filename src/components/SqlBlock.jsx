import React from 'react';

const SqlBlock = ({ code }) => {
    // Simple syntax highlighting regex-based for visual effect
    // In a real production app, we might use PrismJS, but this is lighter and sufficient for this demo.

    const keywords = ['SELECT', 'FROM', 'WHERE', 'AND', 'OR', 'LIKE', 'GROUP BY', 'HAVING', 'ORDER BY', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'JOIN', 'LEFT', 'RIGHT', 'INNER'];

    const highlight = (text) => {
        return text.split(/(\s+)/).map((part, index) => {
            if (keywords.includes(part.toUpperCase())) {
                return <span key={index} className="text-violet-400 font-bold">{part}</span>;
            }
            return part;
        });
    };

    return (
        <div className="mt-4 rounded-lg overflow-hidden border border-slate-700 bg-slate-900 shadow-inner">
            <div className="flex items-center px-4 py-2 bg-slate-800 border-b border-slate-700">
                <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                <span className="ml-4 text-xs text-slate-400 font-mono">SQL Editor</span>
            </div>
            <pre className="p-4 font-mono text-sm text-slate-300 overflow-x-auto">
                <code>{highlight(code)}</code>
            </pre>
        </div>
    );
};

export default SqlBlock;
