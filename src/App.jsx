import React, { useState, useMemo } from 'react';
import Layout from './components/Layout';
import Tabs from './components/Tabs';
import SearchBar from './components/SearchBar';
import Card from './components/Card';
import { questionsData } from './data';
import { GraduationCap } from 'lucide-react';

const HeaderSimple = () => (
  <div className="text-center mb-12">
    <div className="inline-flex items-center justify-center p-3 mb-6 rounded-2xl bg-indigo-500/20 text-indigo-300 ring-1 ring-indigo-500/50 shadow-[0_0_20px_rgba(99,102,241,0.3)]">
      <GraduationCap size={32} />
    </div>
    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-slate-400 mb-4 tracking-tight">
      TM351 Review
    </h1>
    <p className="text-slate-400 text-lg max-w-2xl mx-auto">
      Master your Data Management & Analysis course with our interactive review engine.
    </p>
  </div>
);

function App() {
  const [activeTab, setActiveTab] = useState('theory');
  const [searchQuery, setSearchQuery] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Reset page when tab or search changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, searchQuery]);

  // Grouping Logic
  const groupedQuestions = useMemo(() => {
    const groups = [];
    let currentGroup = null;

    questionsData.forEach(item => {
      // If it's a Context item, start a new group
      if (item.isContext) {
        // Save previous group if it exists
        if (currentGroup) {
          groups.push(currentGroup);
        }
        // Start new group
        currentGroup = {
          type: 'group',
          ...item,
          questions: []
        };
      }
      // If matches current group type (e.g., all SQL), add to group
      else if (currentGroup && item.type === currentGroup.type) {
        currentGroup.questions.push(item);
      }
      // Otherwise, it's a standalone item
      else {
        // Push previous group if finished
        if (currentGroup) {
          groups.push(currentGroup);
          currentGroup = null;
        }
        groups.push({ type: 'single', data: item });
      }
    });
    // Push final group
    if (currentGroup) groups.push(currentGroup);

    return groups;
  }, []);

  // Filter Groups based on Tab and Search
  const filteredGroups = useMemo(() => {
    return groupedQuestions.filter(group => {
      // define reusable match function
      const matchesSearch = (text) => text.toLowerCase().includes(searchQuery.toLowerCase());

      if (group.type === 'single') { // Standard individual card
        const q = group.data;
        const matchesTab = q.type.toLowerCase() === activeTab;

        let aText = '';
        if (typeof q.a === 'string') {
          aText = q.a;
        } else if (React.isValidElement(q.a)) {
          // We can't easily search inside React elements without more complex logic, 
          // but we can search the question.
        }

        return matchesTab && (matchesSearch(q.q) || matchesSearch(aText));
      } else {
        // Scenario Group logic
        // We assume the group.type matches the category (e.g. 'SQL' or 'MongoDB')
        const groupType = group.type.toLowerCase();
        const matchesTab = groupType === activeTab;

        // Search matches if Parent matches OR any child matches
        const parentMatches = matchesSearch(group.q);
        const childrenMatch = group.questions.some(q => matchesSearch(q.q));

        return matchesTab && (parentMatches || childrenMatch);
      }
    });
  }, [groupedQuestions, activeTab, searchQuery]);

  // Pagination now works on GROUPS, not individual questions
  const totalPages = Math.ceil(filteredGroups.length / itemsPerPage);
  const paginatedGroups = filteredGroups.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const [showAllAnswers, setShowAllAnswers] = useState(false);

  return (
    <Layout>
      <HeaderSimple />

      <Tabs activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto mb-8 items-center">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        {activeTab === 'mcq' && (
          <button
            onClick={() => setShowAllAnswers(!showAllAnswers)}
            className={`px-4 py-3 rounded-xl border flex items-center gap-2 transition-all whitespace-nowrap
                    ${showAllAnswers
                ? 'bg-indigo-500 text-white border-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.3)]'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'}`}
          >
            {showAllAnswers ? 'Hide Answers' : 'Show Answers'}
          </button>
        )}
      </div>

      <div className="flex flex-col gap-8 pb-20 max-w-4xl mx-auto">
        {paginatedGroups.length > 0 ? (
          paginatedGroups.map((group, idx) => {
            if (group.type === 'single') {
              return <Card key={group.data.id} data={group.data} showGlobalAnswer={showAllAnswers} />;
            } else {
              // Render Scenario Group
              return (
                <div key={group.id} className="rounded-2xl border border-slate-700 bg-slate-900/50 overflow-hidden">
                  {/* Scenario Header */}
                  <div className="p-6 border-b border-slate-700 bg-slate-800/80">
                    <h2 className="text-xl md:text-2xl font-bold text-amber-100 mb-4">{group.q}</h2>
                    <div className="text-slate-300 text-sm md:text-base">{group.a}</div>
                  </div>

                  {/* Sub-Questions */}
                  <div className="p-6 space-y-4 bg-slate-900/30">
                    {group.questions.map(q => (
                      <Card key={q.id} data={q} isSubQuestion={true} showGlobalAnswer={showAllAnswers} />
                    ))}
                  </div>
                </div>
              );
            }
          })
        ) : (
          <div className="text-center py-20 bg-slate-800 rounded-xl border border-slate-700">
            <p className="text-slate-500 text-lg">No questions found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 pb-10">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 disabled:opacity-50 hover:bg-slate-700 transition-colors"
          >
            Previous
          </button>
          <span className="px-4 py-2 text-slate-400">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 disabled:opacity-50 hover:bg-slate-700 transition-colors"
          >
            Next
          </button>
        </div>
      )}
    </Layout>
  );
}

export default App;
