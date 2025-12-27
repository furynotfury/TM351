import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Database, FileText, Activity, Terminal, Server, ListChecks, GitCompare } from 'lucide-react';
import SqlBlock from './SqlBlock';

const Card = ({ data, isSubQuestion = false, showGlobalAnswer = false }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);
    const [userAnswer, setUserAnswer] = useState('');
    const [feedback, setFeedback] = useState(null);
    const [isAnswerRevealed, setIsAnswerRevealed] = useState(showGlobalAnswer);

    const isCode = data.type === 'SQL' || data.type === 'MongoDB';
    const isMCQ = data.type === 'MCQ';

    // Update revealed state if global toggle changes
    React.useEffect(() => {
        if (showGlobalAnswer) setIsAnswerRevealed(true);
    }, [showGlobalAnswer]);

    const checkAnswer = () => {
        if (!data.solution) return;

        // Normalization: remove spaces, newlines, semicolons, and quotes consistency
        const normalize = (str) => str
            .replace(/\s+/g, '') // Remove all whitespace
            .replace(/['"`]/g, '"') // Normalize quotes
            .replace(/;/g, '') // Remove semicolons
            .toLowerCase(); // Case insensitive for keywords (though tricky for strings, it's safer for learning)

        const user = normalize(userAnswer);
        const sol = normalize(data.solution);

        if (user === sol) {
            setFeedback({ type: 'success', message: 'Correct! Great job.' });
            setIsAnswerRevealed(true);
        } else {
            setFeedback({ type: 'error', message: 'Incorrect. Try again or check the solution.' });
        }
    };

    // Render content based on type
    const renderAnswer = () => {
        const hasPracticeMode = (data.type === 'MongoDB' || data.type === 'SQL') && data.solution;

        const answerContent = (
            <div className={`transition-all duration-300 ${!isAnswerRevealed && hasPracticeMode ? 'opacity-50 blur-sm pointer-events-none select-none' : 'opacity-100'}`}>
                {isMCQ ? (
                    <div className="space-y-2 mt-2">
                        {data.options.map((option, idx) => {
                            const isSelected = selectedOption === idx;
                            const isCorrect = data.correctAnswer === idx;
                            const showStatus = showGlobalAnswer || selectedOption !== null;

                            let optionClass = "w-full text-left p-3 rounded-lg border transition-all text-sm ";

                            if (showStatus) {
                                if (isCorrect) {
                                    optionClass += "bg-emerald-500/20 border-emerald-500/50 text-emerald-200";
                                } else if (isSelected) {
                                    optionClass += "bg-rose-500/20 border-rose-500/50 text-rose-200";
                                } else {
                                    optionClass += "bg-slate-800/50 border-slate-700 text-slate-400 opacity-50";
                                }
                            } else {
                                optionClass += "bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-slate-500";
                            }

                            return (
                                <button
                                    key={idx}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedOption(idx);
                                    }}
                                    disabled={showGlobalAnswer}
                                    className={optionClass}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs
                                           ${showStatus && isCorrect ? 'border-emerald-500 bg-emerald-500 text-white' :
                                                showStatus && isSelected ? 'border-rose-500 bg-rose-500 text-white' :
                                                    'border-slate-600 text-slate-500'
                                            } `}>
                                            {String.fromCharCode(65 + idx)}
                                        </div>
                                        <span>{option}</span>
                                    </div>
                                </button>
                            )
                        })}
                        {selectedOption !== null && !showGlobalAnswer && (
                            <div className={`text-xs font-bold mt-2 ${selectedOption === data.correctAnswer ? 'text-emerald-400' : 'text-rose-400'}`}>
                                {selectedOption === data.correctAnswer ? 'Correct Answer!' : 'Incorrect. Try again?'}
                            </div>
                        )}
                        {(showGlobalAnswer || selectedOption !== null) && data.explanation && (
                            <div className="mt-3 p-3 bg-slate-900/50 rounded border border-indigo-500/20 text-xs text-slate-300 leading-relaxed">
                                <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                                {data.explanation}
                            </div>
                        )}
                    </div>
                ) : (
                    <>
                        {isCode && !data.isContext && typeof data.a === 'string' ? (
                            <SqlBlock code={data.a} />
                        ) : (
                            <div className="text-slate-300 leading-relaxed text-sm">{data.a}</div>
                        )}
                    </>
                )}
            </div>
        );

        if (hasPracticeMode) {
            return (
                <div className="space-y-4">
                    {/* Practice Area */}
                    <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
                        <label className="block text-xs font-bold text-indigo-400 mb-2 uppercase tracking-wide">
                            Practice Area
                        </label>
                        <div className="relative">
                            <textarea
                                value={userAnswer}
                                onChange={(e) => setUserAnswer(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                                        checkAnswer();
                                    }
                                }}
                                placeholder={data.type === 'SQL' ? "SELECT * FROM ..." : "db.collection.find(...)"}
                                className="w-full bg-slate-950/50 border border-slate-700 rounded p-3 text-sm font-mono text-slate-300 focus:outline-none focus:border-indigo-500 placeholder:text-slate-600 resize-y min-h-[80px]"
                            />
                            <div className="absolute bottom-2 right-2 flex gap-2">
                                <button
                                    onClick={checkAnswer}
                                    className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded shadow-lg transition-all"
                                >
                                    Check
                                </button>
                            </div>
                        </div>

                        {feedback && (
                            <div className={`mt-2 text-xs font-bold px-3 py-2 rounded ${feedback.type === 'success'
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                                }`}>
                                {feedback.message}
                            </div>
                        )}
                    </div>

                    {/* Answer Section Wrapper */}
                    <div className="relative">
                        {!isAnswerRevealed && (
                            <div className="absolute inset-0 z-10 flex items-center justify-center">
                                <button
                                    onClick={() => setIsAnswerRevealed(true)}
                                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-lg border border-slate-600 shadow-xl transition-all flex items-center gap-2"
                                >
                                    <FileText size={14} /> Show Solution
                                </button>
                            </div>
                        )}
                        {answerContent}
                    </div>
                </div>
            );
        }

        return answerContent;
    };

    const getIcon = () => {
        switch (data.type) {
            case 'SQL': return <Database size={14} className="text-amber-400" />;
            case 'MongoDB': return <Server size={14} className="text-emerald-400" />;
            case 'Theory': return <FileText size={14} className="text-indigo-400" />;
            case 'MCQ': return <ListChecks size={14} className="text-rose-400" />;
            case 'Similarity': return <GitCompare size={14} className="text-blue-400" />;
            case 'Practical': return <Activity size={14} className="text-cyan-400" />;
            default: return <Terminal size={14} />;
        }
    };

    const getTypeStyle = () => {
        switch (data.type) {
            case 'SQL': return 'bg-amber-500/10 border-amber-500/30 text-amber-300';
            case 'MongoDB': return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300';
            case 'Theory': return 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300';
            case 'MCQ': return 'bg-rose-500/10 border-rose-500/30 text-rose-300';
            case 'Similarity': return 'bg-blue-500/10 border-blue-500/30 text-blue-300';
            case 'Practical': return 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300';
            default: return 'bg-slate-700/50 border-slate-600 text-slate-300';
        }
    };

    if (data.isContext) {
        return (
            <div className="glass-card rounded-xl p-8 mb-4 border-l-4 border-l-amber-500/50 bg-slate-900/80">
                <h3 className="text-xl font-bold text-amber-100 mb-4">{data.q}</h3>
                <div className="text-slate-300">{data.a}</div>
            </div>
        );
    }

    return (
        <div
            className={`group transition-all duration-200 
                ${isSubQuestion
                    ? 'bg-slate-800/50 border border-slate-700 rounded-lg p-4 hover:border-indigo-500/30'
                    : 'glass-card rounded-xl p-6'
                } 
                ${isOpen ? 'ring-1 ring-indigo-500/30 bg-slate-800' : ''}`}
        >
            <div
                className="flex justify-between items-start cursor-pointer"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="flex-1 pr-4">
                    <div className="flex items-center gap-3 mb-3">
                        <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full border flex items-center gap-1 ${getTypeStyle()}`}>
                            {getIcon()}
                            {data.type}
                        </span>
                        {data.marks && (
                            <span className="text-[10px] font-mono text-slate-500 bg-slate-900/50 px-2 py-0.5 rounded border border-white/5">
                                {data.marks} MARKS
                            </span>
                        )}
                    </div>
                    <h3 className="text-base md:text-lg font-medium text-slate-100 leading-snug">
                        {data.q}
                    </h3>
                    {(data.database || data.collection) && data.type === 'MongoDB' && (
                        <div className="flex gap-4 mt-2 text-xs font-mono text-slate-400">
                            {data.database && (
                                <span className="bg-slate-950/50 px-2 py-1 rounded border border-slate-800">
                                    <span className="text-amber-500">DB:</span> {data.database}
                                </span>
                            )}
                            {data.collection && (
                                <span className="bg-slate-950/50 px-2 py-1 rounded border border-slate-800">
                                    <span className="text-emerald-500">COLL:</span> {data.collection}
                                </span>
                            )}
                        </div>
                    )}
                </div>
                <button className={`p-2 rounded-full transition-colors shrink-0 ${isOpen ? 'bg-indigo-500/20 text-indigo-300' : 'text-slate-500 group-hover:bg-slate-700 group-hover:text-slate-300'}`}>
                    {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
            </div>

            <div className={`grid transition - all duration - 200 ease -in -out ${isOpen ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'} `}>
                <div className="overflow-hidden">
                    <div className="pt-4 border-t border-slate-700 relative">
                        {/* Answer Label */}
                        <div className="absolute -top-3 left-0 bg-slate-800 px-2 text-[10px] text-slate-500 font-mono">
                            ANSWER
                        </div>
                        <div className="pt-2">
                            {renderAnswer()}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default React.memo(Card);
