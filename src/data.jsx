import React from 'react';
import SqlBlock from './components/SqlBlock';

// Categories: 'Theory', 'SQL', 'MongoDB', 'MCQ'

export const questionsData = [
    // --- Theory Section ---
    {
        id: "th_q1", type: "Theory", marks: 5,
        q: "1. What are SQL Views? Explain.",
        a: (
            <div className="space-y-3 text-sm text-slate-300">
                <p>
                    <strong className="text-indigo-300">Definition:</strong> A view is the resultant table from the execution of an SQL SELECT query on a database.
                </p>
                <div className="bg-slate-800/50 p-3 rounded border-l-2 border-indigo-500">
                    <strong className="text-indigo-300 block mb-1">Usage:</strong>
                    A view may be used in <em className="text-white">any SQL statement where a table is expected</em>, for example, on the <code className="bg-slate-700 px-1 rounded text-xs">FROM</code> clause of a SELECT statement.
                </div>
            </div>
        )
    },
    {
        id: "th_q2", type: "Theory", marks: 5,
        q: "2. What are the conditions of Third Normal Form (3NF)? How to represent data in 3NF?",
        a: (
            <div className="space-y-4 text-sm text-slate-300">
                <div>
                    <strong className="text-indigo-300 block mb-1">Conditions:</strong>
                    <ul className="list-disc ml-5 space-y-1">
                        <li>Must be in <strong>2NF</strong>.</li>
                        <li>Every non-primary key attribute must be <strong>wholly dependent</strong> on the whole primary key (No Transitive Dependency).</li>
                    </ul>
                </div>
                <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                    <strong className="text-indigo-300 block mb-1">Representation:</strong>
                    Remove any attributes that are not directly dependent on the primary key to <strong>separate relations</strong>, and choose a new primary key for each new relation.
                </div>
            </div>
        )
    },
    {
        id: "th_q3", type: "Theory", marks: 5,
        q: "3. Explain the working of the K-NN algorithm and discuss its advantages and limitations. Discuss the impact of 'K'.",
        a: (
            <div className="space-y-4 text-sm text-slate-300">
                <div>
                    <strong className="text-indigo-300 block mb-1">Working:</strong>
                    It finds the <strong>K nearest neighbors</strong> to a new data point based on a distance metric, and assigns the majority class (classification) or average value (regression) to it.
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-emerald-900/20 p-3 rounded border border-emerald-500/20">
                        <strong className="text-emerald-300 block mb-1 text-xs uppercase">Advantages</strong>
                        <ul className="list-disc ml-4 text-xs space-y-1">
                            <li>Simple & Flexible.</li>
                            <li>Robust to noisy data.</li>
                            <li>Works well with non-linear data.</li>
                        </ul>
                    </div>
                    <div className="bg-rose-900/20 p-3 rounded border border-rose-500/20">
                        <strong className="text-rose-300 block mb-1 text-xs uppercase">Limitations</strong>
                        <ul className="list-disc ml-4 text-xs space-y-1">
                            <li>Computationally expensive (large datasets).</li>
                            <li>Sensitive to choice of 'K' & distance metric.</li>
                        </ul>
                    </div>
                </div>

                <div className="bg-slate-800/50 p-3 rounded border-l-2 border-amber-500">
                    <strong className="text-amber-300 block mb-1">Impact of 'K':</strong>
                    <ul className="list-disc ml-5 space-y-1 text-xs">
                        <li><strong className="text-slate-200">Small K:</strong> Overfitting (model too complex & sensitive to noise).</li>
                        <li><strong className="text-slate-200">Large K:</strong> Underfitting (model too simple & misses patterns).</li>
                        <li><strong className="text-slate-200">Optimal K:</strong> Determined via cross-validation.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "th_q4", type: "Theory", marks: 5,
        q: "4. Which are the three types of subqueries? Explain each.",
        a: (
            <ul className="list-decimal ml-5 space-y-3 text-sm text-slate-300">
                <li>
                    <strong className="text-indigo-300">Scalar Subquery:</strong> Returns a single column and single row (one value).
                    <br /><span className="text-slate-500 text-xs">Used in SELECT, WHERE, HAVING.</span>
                </li>
                <li>
                    <strong className="text-indigo-300">Row Subquery:</strong> Returns two or more columns, as a single row.
                    <br /><span className="text-slate-500 text-xs">Used wherever a single row is needed (e.g. comparisons).</span>
                </li>
                <li>
                    <strong className="text-indigo-300">Table Subquery:</strong> Returns one or more columns and rows (a table).
                    <br /><span className="text-slate-500 text-xs">Used in FROM, WHERE, HAVING.</span>
                </li>
            </ul>
        )
    },
    {
        id: "th_q5", type: "Theory", marks: 5,
        q: "5. How can indexes help to improve the performance of search query?",
        a: (
            <div className="space-y-2 text-sm text-slate-300">
                <p>We can use indexes to improve the performance of <code className="bg-slate-700 px-1 rounded text-xs">SELECT</code> queries that include search conditions specified by <code className="bg-slate-700 px-1 rounded text-xs">WHERE</code> clauses.</p>
                <div className="p-3 bg-emerald-900/10 border border-emerald-500/20 rounded">
                    <strong className="text-emerald-300">Benefit:</strong> If the condition references an indexed column, the query reads the value <strong>directly from the index</strong> rather than scanning the entire table.
                </div>
            </div>
        )
    },
    {
        id: "th_q6", type: "Theory", marks: 5,
        q: "6. The roll-up and drill-down operations are inverses of each other. Explain?",
        a: (
            <div className="space-y-4 text-sm text-slate-300">
                <div className="bg-slate-800/50 p-3 rounded border-l-4 border-indigo-500">
                    <strong className="text-indigo-300 block mb-1">Roll-up:</strong>
                    Performs aggregation by <strong>ascending</strong> a hierarchy or reducing dimensions.
                    <br /><span className="text-xs text-slate-400">Result: Produces summary data from detailed data.</span>
                </div>
                <div className="bg-slate-800/50 p-3 rounded border-l-4 border-teal-500">
                    <strong className="text-teal-300 block mb-1">Drill-down (Inverse):</strong>
                    Moves to a more <strong>detailed view</strong> by descending a hierarchy or increasing dimensions.
                    <br /><span className="text-xs text-slate-400">Result: Performs distribution to show finer details.</span>
                </div>
            </div>
        )
    },

    // --- SQL Section ---
    {
        id: "th_q7", type: "Theory", marks: 5,
        q: "7. What are the advantages of RDBMSs?",
        a: (
            <ul className="list-disc ml-5 space-y-2 text-sm text-slate-300">
                <li><strong className="text-indigo-300">Theoretical Basis:</strong> Strong mathematical foundation (Relational Algebra).</li>
                <li><strong className="text-indigo-300">Efficiency:</strong> Stores information efficiently avoiding duplication.</li>
                <li><strong className="text-indigo-300">Integrity:</strong> Guards against data redundancy and inconsistency.</li>
                <li><strong className="text-indigo-300">Transactions:</strong> ACID properties guarantee data consistency.</li>
                <li><strong className="text-indigo-300">Maturity:</strong> Robust, efficient, and fully featured engines.</li>
            </ul>
        )
    },
    {
        id: "th_q8", type: "Theory", marks: 5,
        q: "8. Which are the four main components of Data Warehousing System?",
        a: (
            <div className="space-y-3 text-sm text-slate-300">
                <ol className="list-decimal ml-5 space-y-1">
                    <li>The <strong>information sources</strong> (Operational DBs, external data).</li>
                    <li>An <strong>Extract, Transform and Load (ETL)</strong> system.</li>
                    <li>The <strong>Enterprise Data Warehouse</strong> (central repository).</li>
                    <li><strong>Business Intelligence (BI)</strong> applications (Reporting, Mining).</li>
                </ol>
            </div>
        )
    },
    {
        id: "th_q9", type: "Theory", marks: 5,
        q: "9. Can normalization avoid 100% redundancy? Please justify your answer.",
        a: (
            <div className="space-y-3 text-sm text-slate-300">
                <p><strong className="text-rose-400">No.</strong> Normalization cannot guarantee 100% elimination of redundancy in all cases.</p>
                <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                    <strong className="text-indigo-300 block mb-1">Justification:</strong>
                    While it reduces redundancy significantly, some redundancy might be necessary for <strong>performance optimization</strong> (denormalization) or due to specific design constraints (e.g., replicating foreign keys is necessary for relationships).
                </div>
            </div>
        )
    },
    {
        id: "th_q10", type: "Theory", marks: 10,
        q: "10. Which are the two different types of Views in SQL? Explain.",
        a: (
            <div className="space-y-4 text-sm text-slate-300">
                <div>
                    <strong className="text-indigo-300">1. Virtual View (Standard View):</strong>
                    <p className="pl-4 text-xs text-slate-400">A virtual table resulting from a SELECT query. It <strong>only exists</strong> when referenced. Data is fetched dynamically from base tables.</p>
                </div>
                <div>
                    <strong className="text-teal-300">2. Materialized View:</strong>
                    <p className="pl-4 text-xs text-slate-400">A <strong>physical table</strong> created and stored on disk. It must be explicitly refreshed (e.g., `REFRESH MATERIALIZED VIEW`) to stay in sync with base tables. Good for performance on heavy queries.</p>
                </div>
            </div>
        )
    },
    {
        id: "th_q11", type: "Theory", marks: 10,
        q: "11. Which are the two main aspects of Data Integration? Explain.",
        a: (
            <div className="space-y-4 text-sm text-slate-300">
                <div className="bg-slate-800/50 p-3 rounded border-l-4 border-indigo-500">
                    <strong className="text-indigo-300 block mb-1">Format Integration:</strong>
                    Ensures <strong>domain consistency</strong>. The format of attributes (e.g., date formats, currency) from different sources is standardized to a common format.
                </div>
                <div className="bg-slate-800/50 p-3 rounded border-l-4 border-teal-500">
                    <strong className="text-teal-300 block mb-1">Semantic Integration:</strong>
                    Concerns ensuring a <strong>consistent meaning</strong> of data. It resolves conflicts where the same term means different things or different terms mean the same thing across systems.
                </div>
            </div>
        )
    },
    {
        id: "th_q12", type: "Theory", marks: 5,
        q: "12. Distinguish between data querying and data mining.",
        a: (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                    <strong className="text-indigo-300 block mb-2 border-b border-slate-600 pb-1">Data Querying</strong>
                    <ul className="list-disc ml-4 space-y-1 text-xs text-slate-300">
                        <li>Asking specific questions for specific answers.</li>
                        <li>Structured (SQL).</li>
                        <li><em>Example:</em> "How many items were sold last month?"</li>
                    </ul>
                </div>
                <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                    <strong className="text-teal-300 block mb-2 border-b border-slate-600 pb-1">Data Mining</strong>
                    <ul className="list-disc ml-4 space-y-1 text-xs text-slate-300">
                        <li>Identifying patterns and relationships.</li>
                        <li>Uses statistical algorithms/ML.</li>
                        <li><em>Example:</em> "How many items are <strong>likely</strong> to be sold next month?" (Prediction).</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "th_q13", type: "Theory", marks: 10,
        q: "13. What is meant by Silhouette analyses? Explain Cluster Cohesion and Separation.",
        a: (
            <div className="space-y-3 text-sm text-slate-300">
                <p><strong className="text-indigo-300">Silhouette Analysis:</strong> A technique for visualizing and estimating the <strong>quality</strong> of clustering.</p>
                <ul className="list-disc ml-5 space-y-2">
                    <li>
                        <strong className="text-emerald-300">Cluster Cohesion:</strong>
                        <span className="text-slate-400 block text-xs">Measures how <strong>close together</strong> points are within the <em>same</em> cluster. (High cohesion is good).</span>
                    </li>
                    <li>
                        <strong className="text-rose-300">Cluster Separation:</strong>
                        <span className="text-slate-400 block text-xs">Measures how <strong>far apart</strong> different clusters are from each other. (High separation is good).</span>
                    </li>
                </ul>
            </div>
        )
    },
    {
        id: "th_q14", type: "Theory", marks: 5,
        q: "14. What is Vector Space Model? What is a Term Vector?",
        a: (
            <div className="space-y-4 text-sm text-slate-300">
                <div>
                    <strong className="text-indigo-300 block mb-1">Vector Space Model:</strong>
                    A method for representing and comparing documents. It treats documents as vectors in a multidimensional space to measure similarity (distance/angle).
                </div>
                <div>
                    <strong className="text-amber-300 block mb-1">Term Vector:</strong>
                    A point in that multidimensional space. Each <strong>dimension</strong> represents a specific word (term). The value in the vector often corresponds to the <strong>frequency</strong> of that term in the document.
                </div>
            </div>
        )
    },
    {
        id: "th_q15", type: "Theory", marks: 5,
        q: "15. Represent the following documents by their term vectors:\nDoc1: 'The caterpillar can wriggle and crawl'\nDoc2: 'The caterpillar can munch and crunch'",
        a: (
            <div className="space-y-3 text-sm text-slate-300 font-mono">
                <div className="bg-slate-900 p-3 rounded border border-slate-700 overflow-x-auto">
                    <p className="text-slate-500 mb-2">// Vocabulary (8 terms):</p>
                    <p className="text-xs break-words">[The, caterpillar, can, wriggle, and, crawl, munch, crunch]</p>
                </div>
                <div className="grid grid-cols-1 gap-2">
                    <div className="bg-slate-800/50 p-2 rounded">
                        <strong className="text-indigo-300">Doc1:</strong> &lt;1, 1, 1, 1, 1, 1, 0, 0&gt;
                    </div>
                    <div className="bg-slate-800/50 p-2 rounded">
                        <strong className="text-teal-300">Doc2:</strong> &lt;1, 1, 1, 0, 1, 0, 1, 1&gt;
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "th_q16", type: "Theory", marks: 5,
        q: "16. Which are the two different types of Visualizations? Explain with an example.",
        a: (
            <div className="space-y-4 text-sm text-slate-300">
                <div className="bg-slate-800/50 p-3 rounded border-l-4 border-amber-500">
                    <strong className="text-amber-300 block mb-1">Story Visualizations:</strong>
                    Produced to <strong>tell a story</strong> to an audience.
                    <br /><span className="text-xs text-slate-400">Ex: A map showing where unemployment is highest.</span>
                </div>
                <div className="bg-slate-800/50 p-3 rounded border-l-4 border-cyan-500">
                    <strong className="text-cyan-300 block mb-1">Answer Visualizations:</strong>
                    Produced to <strong>supply an answer</strong> to a specific question for a specific person.
                    <br /><span className="text-xs text-slate-400">Ex: A manager asking for a specific graph of product sales.</span>
                </div>
            </div>
        )
    },
    {
        id: "th_q17", type: "Theory", marks: 6,
        q: "17. Explain any 5 core functions provided by DBMS.",
        a: (
            <ul className="list-disc ml-5 space-y-2 text-sm text-slate-300">
                <li><strong>Data Definition:</strong> DDL to define schemas and constraints.</li>
                <li><strong>Data Manipulation:</strong> DML to create, read, update, delete (CRUD).</li>
                <li><strong>Constraint Enforcement:</strong> Automatically maintaining integrity.</li>
                <li><strong>Access Control:</strong> Managing user rights and security.</li>
                <li><strong>Transaction Support:</strong> Ensuring update sequences are atomic (commit/rollback).</li>
                <li><strong>Concurrency Support:</strong> Handling simultaneous updates safely.</li>
            </ul>
        )
    },
    {
        id: "th_q18", type: "Theory", marks: 5,
        q: "18. Which are the two transaction types in a Database? Explain.",
        a: (
            <div className="space-y-3 text-sm text-slate-300">
                <div>
                    <strong className="text-indigo-300">1. Read-only Transactions:</strong>
                    <p className="text-xs text-slate-400 mt-1">Do not change database content. Multiple can run simultaneously without conflict.</p>
                </div>
                <div>
                    <strong className="text-rose-300">2. Update Transactions:</strong>
                    <p className="text-xs text-slate-400 mt-1">Change database content. Can cause <strong>conflicts</strong> if multiple transactions try to update the same data simultaneously.</p>
                </div>
            </div>
        )
    },
    {
        id: "th_q19", type: "Theory", marks: 6,
        q: "19. What is the difference between Nearest Neighbor and k-Nearest Neighbors algorithm?",
        a: (
            <div className="bg-slate-800/50 p-4 rounded border border-slate-700 text-sm text-slate-300">
                <p className="mb-2">Both rely on the concept of nearest neighbors for classification/regression.</p>
                <ul className="list-disc ml-5 space-y-2">
                    <li><strong className="text-amber-300">NN (Nearest Neighbor):</strong> Considers only the <strong>single</strong> nearest neighbor (k=1).</li>
                    <li><strong className="text-amber-300">k-NN:</strong> Considers a <strong>user-specified number (k)</strong> of nearest neighbors and uses voting/averaging.</li>
                </ul>
            </div>
        )
    },

    // --- SQL Section ---
    {
        id: "travel_ctx", type: "SQL", isContext: true,
        q: "Travel Agency Database Schema",
        a: (
            <div className="text-sm space-y-4 text-slate-400">
                <p>A Travel Agency Management System models a travel agency's system. The schema is given below:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Customers</strong>
                        Customer_ID (PK), First_Name, Last_Name, Email, Phone, Address
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Destinations</strong>
                        Destination_ID (PK), City, Country, Description
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Packages</strong>
                        Package_ID (PK), Package_Name, Destination_ID (FK), Price, Duration, Slots
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Bookings</strong>
                        Booking_ID (PK), Customer_ID (FK), Package_ID (FK), Date, Amount, Status
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Flights</strong>
                        Flight_ID (PK), Number, Airline, Dep/Arr Airports & Times, Price
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Package_Flights</strong>
                        Package_ID (FK), Flight_ID (FK) - Composite PK
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700 md:col-span-2">
                        <strong className="text-amber-300 block mb-1">Staff</strong>
                        Staff_ID (PK), First_Name, Last_Name, Role, Hire_Date
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "tr_q1", type: "SQL",
        q: "1. List the First_Name and Last_Name of all customers who have a Total_Amount greater than 1000 for their bookings.",
        database: "Travel Agency",
        solution: `SELECT C.First_Name, C.Last_Name
FROM Customers AS C
JOIN Bookings AS B ON C.Customer_ID = B.Customer_ID
WHERE B.Total_Amount > 1000;`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT C.First_Name, C.Last_Name
FROM Customers AS C
JOIN Bookings AS B ON C.Customer_ID = B.Customer_ID
WHERE B.Total_Amount > 1000;`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>SELECT</strong>: Retrieve <code className="text-slate-200">First_Name</code> and <code className="text-slate-200">Last_Name</code> from the Customers table.</li>
                        <li><strong>FROM</strong>: Start with the <code className="text-slate-200">Customers</code> table (aliased as C).</li>
                        <li><strong>JOIN</strong>: Connect with the <code className="text-slate-200">Bookings</code> table (aliased as B) where <code className="text-slate-200">Customer_ID</code> matches.</li>
                        <li><strong>WHERE</strong>: Filter the results to include only bookings with a <code className="text-slate-200">Total_Amount</code> greater than 1000.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "tr_q2", type: "SQL",
        q: "2. Calculate the total Available_Slots for each City where the sum of Available_Slots for that city is less than 100.",
        database: "Travel Agency",
        solution: `SELECT D.City, SUM(P.Available_Slots) AS Total_Available_Slots
FROM Destinations AS D
JOIN Packages AS P ON D.Destination_ID = P.Destination_ID
GROUP BY D.City
HAVING SUM(P.Available_Slots) < 100;`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT D.City, SUM(P.Available_Slots) AS Total_Available_Slots
FROM Destinations AS D
JOIN Packages AS P ON D.Destination_ID = P.Destination_ID
GROUP BY D.City
HAVING SUM(P.Available_Slots) < 100;`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>SELECT</strong>: Retrieve the <code className="text-slate-200">City</code> and calculate the sum of <code className="text-slate-200">Available_Slots</code>.</li>
                        <li><strong>FROM</strong>: Start with the <code className="text-slate-200">Destinations</code> table.</li>
                        <li><strong>JOIN</strong>: Connect with <code className="text-slate-200">Packages</code> on <code className="text-slate-200">Destination_ID</code>.</li>
                        <li><strong>GROUP BY</strong>: Group the results by <code className="text-slate-200">City</code> to calculate the sum per city.</li>
                        <li><strong>HAVING</strong>: Filter the grouped results directly to keep only cities with total slots less than 100.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "tr_q3", type: "SQL",
        q: "3. Display the Airline and number of unique packages from each airline, ordered by number of packages in descending order.",
        database: "Travel Agency",
        solution: `SELECT F.Airline, COUNT(DISTINCT PF.Package_ID) AS Number_Of_Packages
FROM Flights AS F
JOIN Package_Flights AS PF ON F.Flight_ID = PF.Flight_ID
GROUP BY F.Airline
ORDER BY Number_Of_Packages DESC;`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT F.Airline, COUNT(DISTINCT PF.Package_ID) AS Number_Of_Packages
FROM Flights AS F
JOIN Package_Flights AS PF ON F.Flight_ID = PF.Flight_ID
GROUP BY F.Airline
ORDER BY Number_Of_Packages DESC;`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>SELECT</strong>: List <code className="text-slate-200">Airline</code> and count unique <code className="text-slate-200">Package_ID</code>s.</li>
                        <li><strong>JOIN</strong>: Connect <code className="text-slate-200">Flights</code> and <code className="text-slate-200">Package_Flights</code> tables.</li>
                        <li><strong>GROUP BY</strong>: Group results by <code className="text-slate-200">Airline</code>.</li>
                        <li><strong>ORDER BY</strong>: Sort the results by the count in descending order (highest first).</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "tr_q4", type: "SQL",
        q: "4. For each Role, find the number of staff members whose Last_Name starts with 'M'.",
        database: "Travel Agency",
        solution: `SELECT Role, COUNT(Staff_ID) AS Count_Of_Staff
FROM Staff
WHERE Last_Name LIKE 'M%'
GROUP BY Role;`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT Role, COUNT(Staff_ID) AS Count_Of_Staff
FROM Staff
WHERE Last_Name LIKE 'M%'
GROUP BY Role;`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>SELECT</strong>: Retrieve <code className="text-slate-200">Role</code> and count the staff members.</li>
                        <li><strong>FROM</strong>: Use the <code className="text-slate-200">Staff</code> table.</li>
                        <li><strong>WHERE</strong>: Filter first for staff whose surname starts with 'M'.</li>
                        <li><strong>GROUP BY</strong>: Group the remaining filtered results by their role to get the count per role.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "tr_q5", type: "SQL",
        q: "5. Update the Role of all staff members whose Hire_Date is before '2020-01-01' to 'Senior Staff' AND whose current Role is 'Sales Agent'.",
        database: "Travel Agency",
        solution: `UPDATE Staff
SET Role = 'Senior Staff'
WHERE Hire_Date < '2020-01-01'
AND Role = 'Sales Agent';`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`UPDATE Staff
SET Role = 'Senior Staff'
WHERE Hire_Date < '2020-01-01'
AND Role = 'Sales Agent';`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>UPDATE</strong>: Specify the <code className="text-slate-200">Staff</code> table to modify.</li>
                        <li><strong>SET</strong>: Define the new value (<code className="text-slate-200">'Senior Staff'</code>) for the <code className="text-slate-200">Role</code> column.</li>
                        <li><strong>WHERE</strong>: Apply two conditions: Hire date must be older than 2020 <strong>AND</strong> the current role must be 'Sales Agent'.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "tr_q6", type: "SQL",
        q: "6. Delete all packages that have Available_Slots less than 5 AND have no current bookings.",
        database: "Travel Agency",
        solution: `DELETE FROM Packages
WHERE Available_Slots < 5 
AND Package_ID NOT IN (
    SELECT DISTINCT Package_ID
    FROM Bookings
);`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`DELETE FROM Packages
WHERE Available_Slots < 5 
AND Package_ID NOT IN (
    SELECT DISTINCT Package_ID
    FROM Bookings
);`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>DELETE FROM</strong>: Remove records from the <code className="text-slate-200">Packages</code> table.</li>
                        <li><strong>WHERE</strong>: Apply first condition: less than 5 slots available.</li>
                        <li><strong>AND ... NOT IN</strong>: Apply second condition using a subquery to ensure the package ID does not appear in the active <code className="text-slate-200">Bookings</code> table.</li>
                    </ul>
                </div>
            </div>
        )
    },

    // --- Company Database Section ---
    {
        id: "comp_ctx", type: "SQL", isContext: true,
        q: "Company Database Schema",
        a: (
            <div className="text-sm space-y-4 text-slate-400">
                <p>A Company database stores information about employees, departments, projects, tasks, etc.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Employee</strong>
                        Employee_ID (PK), First_Name, Last_Name, Date_of_Birth, Gender, Address, Phone, Email, Department_ID (FK)
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Department</strong>
                        Department_ID (PK), Department_Name
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Project</strong>
                        Project_ID (PK), Project_Name, Start_Date, End_Date, Project_Manager
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Task</strong>
                        Task_ID (PK), Project_ID (FK), Task_Name, Description, Start_Date, End_Date, Assigned_To_Employee_ID (FK)
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Attendance</strong>
                        Attendance_ID (PK), Employee_ID (FK), Attendance_Date, Clock_In_Time, Clock_Out_Time
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Salary</strong>
                        Salary_ID (PK), Employee_ID (FK), Salary_Amount, Payment_Date
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700 md:col-span-2">
                        <strong className="text-amber-300 block mb-1">Training</strong>
                        Training_ID (PK), Employee_ID (FK), Training_Name, Training_Date, Duration, Trainer
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "comp_q1", type: "SQL", marks: 5,
        q: "a. Retrieve first name, last name of employees along with their department names for employees who work in the 'Marketing' department.",
        database: "Company",
        solution: `SELECT e.First_Name, e.Last_Name, d.Department_Name
FROM Employee e
JOIN Department d ON e.Department_ID = d.Department_ID
WHERE d.Department_Name = 'Marketing';`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT e.First_Name, e.Last_Name, d.Department_Name
FROM Employee e
JOIN Department d ON e.Department_ID = d.Department_ID
WHERE d.Department_Name = 'Marketing';`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>SELECT</strong>: Get names and department name.</li>
                        <li><strong>JOIN</strong>: Join Employee and Department tables on ID.</li>
                        <li><strong>WHERE</strong>: Filter for specific department 'Marketing'.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "comp_q2", type: "SQL", marks: 6,
        q: "b. Find the projects that have more than 3 tasks assigned to them and list the project names along with the task counts.",
        database: "Company",
        solution: `SELECT p.Project_Name, COUNT(*) AS Task_Count
FROM Project p
JOIN Task t ON p.Project_ID = t.Project_ID
GROUP BY p.Project_Name
HAVING COUNT(*) > 3;`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT p.Project_Name, COUNT(*) AS Task_Count
FROM Project p
JOIN Task t ON p.Project_ID = t.Project_ID
GROUP BY p.Project_Name
HAVING COUNT(*) > 3;`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>JOIN</strong>: Connect Projects with Tasks.</li>
                        <li><strong>GROUP BY</strong>: Group by Project Name to count tasks per project.</li>
                        <li><strong>HAVING COUNT(audition_id) &gt; 5</strong>: This ensures that only performers with more than 5 auditions are included in the result.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "comp_q3", type: "SQL", marks: 4,
        q: "c. Find the number of employees who have attended training sessions and list the training names along with the employee counts.",
        solution: `SELECT tr.Training_Name, COUNT(*) AS Employee_Count
FROM Training tr
JOIN Employee e ON tr.Employee_ID = e.Employee_ID
GROUP BY tr.Training_Name;`,
        a: `SELECT tr.Training_Name, COUNT(*) AS Employee_Count
FROM Training tr
JOIN Employee e ON tr.Employee_ID = e.Employee_ID
GROUP BY tr.Training_Name;`
    },
    {
        id: "comp_q4", type: "SQL", marks: 5,
        q: "d. Write a query to increase the salary of all employees in the 'Marketing' department by 10%.",
        solution: `UPDATE Salary s
JOIN Employee e ON s.Employee_ID = e.Employee_ID
JOIN Department d ON e.Department_ID = d.Department_ID
SET s.Salary_Amount = s.Salary_Amount * 1.1
WHERE d.Department_Name = 'Marketing';`,
        a: `UPDATE Salary s
JOIN Employee e ON s.Employee_ID = e.Employee_ID
JOIN Department d ON e.Department_ID = d.Department_ID
SET s.Salary_Amount = s.Salary_Amount * 1.1
WHERE d.Department_Name = 'Marketing';`
    },
    {
        id: "comp_q5", type: "SQL", marks: 6,
        q: "e. Retrieve employees whose last names contain the letter 'a' and who work in the 'Sales' department.",
        solution: `SELECT e.*
FROM Employee e
JOIN Department d ON e.Department_ID = d.Department_ID
WHERE e.Last_Name LIKE '%a%' AND d.Department_Name = 'Sales';`,
        a: `-- Solution 1 (Using Sub-query)
SELECT *
FROM Employee
WHERE Last_Name LIKE '%a%' AND Department_ID IN (
    SELECT Department_ID
    FROM Department
    WHERE Department_Name = 'Sales'
);

-- Solution 2 (Using Join)
SELECT e.*
FROM Employee e
JOIN Department d ON e.Department_ID = d.Department_ID
WHERE e.Last_Name LIKE '%a%' AND d.Department_Name = 'Sales';`
    },
    {
        id: "comp_q6", type: "SQL", marks: 4,
        q: "f. Delete all records of male employees from 'Employee' table who belong to the 'Sales' department.",
        solution: `DELETE FROM Employee e
JOIN Department d ON e.Department_ID = d.Department_ID
WHERE e.Gender = 'Male' AND d.Department_Name = 'Sales';`,
        a: `-- Solution 1 (Using Sub-query)
DELETE FROM Employee
WHERE Gender = 'Male' AND Department_ID IN (
    SELECT Department_ID
    FROM Department
    WHERE Department_Name = 'Sales'
);

-- Solution 2 (Using Join)
DELETE FROM Employee e
JOIN Department d ON e.Department_ID = d.Department_ID
WHERE e.Gender = 'Male' AND d.Department_Name = 'Sales';`
    },

    // --- Hospital Database Section ---
    {
        id: "hosp_ctx", type: "SQL", isContext: true,
        q: "Hospital Database Schema",
        a: (
            <div className="text-sm space-y-4 text-slate-400">
                <p>Stores information about patients, admissions, doctors, appointments, and lab results.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Patient</strong>
                        Patient_ID (PK), firstName, lastName, dateOfBirth, gender, address, phone...
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Admission</strong>
                        Admission_ID (PK), Patient_ID, Admission_date, Discharge_date, Admission_status, Doctor_ID
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Doctor</strong>
                        Doctor_ID (PK), firstName, lastName, specialization, department...
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Appointment</strong>
                        Appointment_ID (PK), Patient_ID, Doctor_ID, Appointment_Date, Appointment_Status
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Medication</strong>
                        Medication_ID (PK), Medication_Name, description
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Prescription</strong>
                        Prescription_ID (PK), Medication_ID, Patient_ID, Doctor_ID, dosage...
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700 md:col-span-2">
                        <strong className="text-amber-300 block mb-1">LabResult</strong>
                        Lab_result_ID (PK), Patient_ID, Test_name, Test_date, Test_result_value, Normal_range
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "hosp_q1", type: "SQL", marks: 5,
        q: "a. Retrieve the first name, phone and appointment date of patient with ID 0876 and appointment status 'CONFIRMED'.",
        database: "Hospital",
        solution: `SELECT firstName, phone, Appointment_Date
FROM Patient 
JOIN Appointment ON Patient.Patient_ID = Appointment.Patient_ID
WHERE Patient.Patient_ID = 0876 AND Appointment_Status = 'Confirmed';`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT firstName, phone, Appointment_Date
FROM Patient 
JOIN Appointment ON Patient.Patient_ID = Appointment.Patient_ID
WHERE Patient.Patient_ID = 0876 AND Appointment_Status = 'Confirmed';`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>JOIN</strong>: Link Patient and Appointment tables.</li>
                        <li><strong>WHERE</strong>: Filter by specific patient ID AND 'Confirmed' status.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "hosp_q2", type: "SQL", marks: 6,
        q: "b. Retrieve the first name of the patient and number of times the patient has been admitted. Include the patients who have admitted more than 5 times.",
        solution: `SELECT p.firstName, COUNT(*) AS admission_count
FROM Patient p
JOIN Admission a ON p.Patient_ID = a.Patient_ID
GROUP BY p.Patient_ID
HAVING COUNT(*) > 5;`,
        a: `SELECT p.firstName, COUNT(*) AS admission_count
FROM Patient p
JOIN Admission a ON p.Patient_ID = a.Patient_ID
GROUP BY p.Patient_ID
HAVING COUNT(*) > 5;`
    },
    {
        id: "hosp_q3", type: "SQL", marks: 4,
        q: "c. Retrieve the count of all patients who have appointments, grouped by gender.",
        solution: `SELECT p.gender, COUNT(DISTINCT p.Patient_ID) AS patient_count
FROM Patient p
INNER JOIN Appointment a ON p.Patient_ID = a.Patient_ID
GROUP BY p.gender;`,
        a: `SELECT p.gender, COUNT(DISTINCT p.Patient_ID) AS patient_count
FROM Patient p
INNER JOIN Appointment a ON p.Patient_ID = a.Patient_ID
GROUP BY p.gender;`
    },
    {
        id: "hosp_q4", type: "SQL", marks: 5,
        q: "d. Update the medication dosage to '500mg' for all prescriptions where the medication name contains the word 'aspirin'.",
        solution: `UPDATE Prescription
SET dosage = '500 mg'
WHERE Medication_ID IN (
    SELECT Medication_ID
    FROM Medication
    WHERE Medication_Name LIKE '%aspirin%'
);`,
        a: `UPDATE Prescription
SET dosage = '500 mg'
WHERE Medication_ID IN (
    SELECT Medication_ID
    FROM Medication
    WHERE Medication_Name LIKE '%aspirin%'
);`
    },
    {
        id: "hosp_q5", type: "SQL", marks: 6,
        q: "e. Retrieve the first name of the patient, test name, and test result for all lab results where the test name contains the word 'blood' and the test result is greater than 100.",
        solution: `SELECT firstName, Test_name, Test_result_value
FROM LabResult 
JOIN Patient ON LabResult.Patient_ID = Patient.Patient_ID
WHERE Test_name LIKE '%blood%' AND Test_result_value > 100;`,
        a: `SELECT firstName, Test_name, Test_result_value
FROM LabResult 
JOIN Patient ON LabResult.Patient_ID = Patient.Patient_ID
WHERE Test_name LIKE '%blood%' AND Test_result_value > 100;`
    },
    {
        id: "hosp_q6", type: "SQL", marks: 4,
        q: "f. Retrieve the prescription ID, medication name, and dosage for each prescription where the medication has a dosage greater than 100.",
        solution: `SELECT Prescription_ID, Medication_Name, dosage
FROM Medication 
JOIN Prescription ON Medication.Medication_ID = Prescription.Medication_ID
WHERE dosage > 100;`,
        a: `SELECT Prescription_ID, Medication_Name, dosage
FROM Medication 
JOIN Prescription ON Medication.Medication_ID = Prescription.Medication_ID
WHERE dosage > 100;`
    },

    // --- Library Database Section ---
    {
        id: "lib_ctx", type: "SQL", isContext: true,
        q: "AOU_LIBRARY Database Schema",
        a: (
            <div className="text-sm space-y-4 text-slate-400">
                <p>Arab Open University Muscat branch library system.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Book</strong>
                        bookID (PK), title, authorName, publisherName, publicationDate, categorylD, ISBN
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Member</strong>
                        memberlD (PK), firstName, lastName, address, phone, email, membershipFees, membershipType
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Borrow</strong>
                        borrowID (PK), bookID, memberlD, borrowDate, returnDate
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Category</strong>
                        categorylD (PK), categoryName
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Reservation</strong>
                        reservationID (PK), bookID, memberlD, reservationDate, reservationStatus
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Fine</strong>
                        finelD (PK), memberlD, bookID, fineAmount, fineDate, paymentStatus
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700 md:col-span-2">
                        <strong className="text-amber-300 block mb-1">Review</strong>
                        reviewID (PK), bookID, memberlD, rating, reviewText
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "lib_q1", type: "SQL", marks: 5,
        q: "a. Retrieve the title, author name and reservation date of all books reserved by a member with member ID 'AOU 456' and reservation status 'CONFIRMED'.",
        solution: `SELECT title, authorName, reservationDate
FROM Book 
JOIN Reservation ON Book.bookID = Reservation.bookID
WHERE memberID = 'AOU_456' AND reservationStatus = 'CONFIRMED';`,
        a: `SELECT title, authorName, reservationDate
FROM Book 
JOIN Reservation ON Book.bookID = Reservation.bookID
WHERE memberID = 'AOU_456' AND reservationStatus = 'CONFIRMED';`
    },
    {
        id: "lib_q2", type: "SQL", marks: 6,
        q: "b. Retrieve the title and number of books that have been borrowed more than 5 times.",
        solution: `SELECT title, COUNT(bookID)
FROM Borrow
GROUP BY title
HAVING COUNT(bookID) > 5;`,
        a: `SELECT title, COUNT(bookID)
FROM Borrow
GROUP BY title
HAVING COUNT(bookID) > 5;`
    },
    {
        id: "lib_q3", type: "SQL", marks: 4,
        q: "c. Retrieve the count of all members who have borrowed books, grouped by membership type.",
        solution: `SELECT COUNT(memberID)
FROM Borrow 
JOIN Member ON Borrow.memberID = Member.memberID
GROUP BY membershipType;`,
        a: `SELECT COUNT(memberID)
FROM Borrow 
JOIN Member ON Borrow.memberID = Member.memberID
GROUP BY membershipType;`
    },
    {
        id: "lib_q4", type: "SQL", marks: 5,
        q: "d. Increase the fine amount for all members of membershipType 'student'.",
        solution: `UPDATE Fine
SET fineAmount = fineAmount + 10
WHERE memberID IN (
    SELECT memberID
    FROM Member
    WHERE membershipType = 'student'
);`,
        a: `UPDATE Fine
SET fineAmount = fineAmount + 10
WHERE memberID IN (
    SELECT memberID
    FROM Member
    WHERE membershipType = 'student'
);`
    },
    {
        id: "lib_q5", type: "SQL", marks: 6,
        q: "e. Retrieve the average rating and number of reviews for each book in the Reviews table. Include only books that have at least 3 reviews and an average rating of 4.0 or higher.",
        solution: `SELECT AVG(rating), COUNT(reviewID)
FROM Review
GROUP BY bookID
HAVING COUNT(reviewID) >= 3 AND AVG(rating) >= 4.0;`,
        a: `SELECT AVG(rating), COUNT(reviewID)
FROM Review
GROUP BY bookID
HAVING COUNT(reviewID) >= 3 AND AVG(rating) >= 4.0;`
    },
    {
        id: "lib_q6", type: "SQL", marks: 4,
        q: "f. Retrieve the title and author of each book, along with the category name. Include only the books in the category 'PHP Programming'.",
        solution: `SELECT title, authorName, categoryName
FROM Book 
JOIN Category ON Book.categoryID = Category.categoryID
WHERE categoryName = 'PHP Programming';`,
        a: `SELECT title, authorName, categoryName
FROM Book 
JOIN Category ON Book.categoryID = Category.categoryID
WHERE categoryName = 'PHP Programming';`
    },

    // --- Al Jeel Book Shop Section ---
    {
        id: "aljeel_ctx", type: "SQL", isContext: true,
        q: "Al Jeel Book Shop Schema",
        a: (
            <div className="text-sm space-y-4 text-slate-400">
                <p>Stores info about books, authors, customers, staff, orders, etc.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Book</strong>
                        book_id (PK), title, price, publication_date, author_code, book_category_code
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Author</strong>
                        author_code (PK), first_name, last_name, auth_email, auth_country
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Customer</strong>
                        cust_id (PK), first_name, last_name, cust_email, cust_phone
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Order</strong>
                        order_id (PK), order_date, order_status, order_value, cust_id
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Order_Item</strong>
                        order_item_id (PK), order_id, book_id
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Book_Category</strong>
                        book_cat_code (PK), description
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "aljeel_q1", type: "SQL", marks: 3,
        q: "a. List all the details of authors from country Bahrain.",
        solution: `SELECT *
FROM author
WHERE auth_country = 'Bahrain';`,
        a: `SELECT *
FROM author
WHERE auth_country = 'Bahrain';`
    },
    {
        id: "aljeel_q2", type: "SQL", marks: 5,
        q: "b. Display order id, customer first name and order date of all orders with status 'Shipped'.",
        solution: `SELECT order_id, first_name, order_date
FROM customer JOIN \`order\`
ON customer.cust_id = \`order\`.cust_id
WHERE order_status = 'Shipped';`,
        a: `SELECT order_id, first_name, order_date
FROM customer JOIN \`order\`
ON customer.cust_id = \`order\`.cust_id
WHERE order_status = 'Shipped';`
    },
    {
        id: "aljeel_q3", type: "SQL", marks: 5,
        q: "c. List each author's code and the total number of books written by that author in book category with code 'IT'.",
        solution: `SELECT author_code, COUNT(book_id)
FROM book
WHERE book_category_code = 'IT'
GROUP BY author_code;`,
        a: `SELECT author_code, COUNT(book_id)
FROM book
WHERE book_category_code = 'IT'
GROUP BY author_code;`
    },
    {
        id: "aljeel_q4", type: "SQL", marks: 5,
        q: "d. Display the customer id and the total order value of each customer. Sort the results in the descending order of the total order value.",
        solution: `SELECT cust_id, SUM(order_value)
FROM \`order\`
GROUP BY cust_id
ORDER BY SUM(order_value) DESC;`,
        a: `SELECT cust_id, SUM(order_value)
FROM \`order\`
GROUP BY cust_id
ORDER BY SUM(order_value) DESC;`
    },
    {
        id: "aljeel_q5", type: "SQL", marks: 5,
        q: "e. Display the order id and the number of books in each order id. Include only the orders if the number of books is greater than 5.",
        solution: `SELECT order_id, COUNT(book_id)
FROM order_item
GROUP BY order_id
HAVING COUNT(book_id) > 5;`,
        a: `SELECT order_id, COUNT(book_id)
FROM order_item
GROUP BY order_id
HAVING COUNT(book_id) > 5;`
    },
    {
        id: "aljeel_q6", type: "SQL", marks: 4,
        q: "f. Decrease the price of the books having book category code 'IT' to 20%.",
        solution: `UPDATE book
SET price = price - (price * 20) / 100
WHERE book_category_code = 'IT';`,
        a: `UPDATE book
SET price = price - (price * 20) / 100
WHERE book_category_code = 'IT';`
    },
    {
        id: "aljeel_q7", type: "SQL", marks: 3,
        q: "g. Remove the book with id 'BK008'.",
        solution: `DELETE FROM book
WHERE book_id = 'BK008';`,
        a: `DELETE FROM book
WHERE book_id = 'BK008';`
    },

    // --- Nursery Database Section ---
    {
        id: "nurs_ctx", type: "SQL", isContext: true,
        q: "Nursery Database Schema",
        a: (
            <div className="text-sm space-y-4 text-slate-400">
                <p>Stores data about Nurseries, Suppliers, Plants, Inventory, etc.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Nurseries</strong>
                        Nursery_ID (PK), Nursery_name, Office_phone, Nursery_address
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Plants</strong>
                        Plant_ID (PK), Plant_name, Plant_description, Plant_Category_Code, Nursery_ID
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Suppliers</strong>
                        Supplier_ID (PK), Supplier_name, Supplier_email, Supplier_phone
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Inventory</strong>
                        Plant_ID (FK), Stock_taking_date, Quantity_in_stock
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Plant_Suppliers</strong>
                        Plant_Supplier_ID (PK), standard_price, Plant_ID, Supplier_ID
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "nurs_q1", type: "SQL", marks: 5,
        q: "a. List the names of nurseries which supplies plants having category code 'HERBAL'.",
        solution: `SELECT Nursery_name
FROM Nurseries 
JOIN Plants ON Nurseries.Nursery_ID = Plants.Nursery_ID
WHERE Plant_Category_Code = 'HERBAL';`,
        a: `SELECT Nursery_name
FROM Nurseries 
JOIN Plants ON Nurseries.Nursery_ID = Plants.Nursery_ID
WHERE Plant_Category_Code = 'HERBAL';`
    },
    {
        id: "nurs_q2", type: "SQL", marks: 5,
        q: "b. List the plant name and standard price of plants supplied by the supplier with id 'SUP001'.",
        solution: `SELECT Plant_name, standard_price
FROM Plants 
JOIN Plant_Suppliers ON Plants.Plant_ID = Plant_Suppliers.Plant_ID
WHERE Supplier_ID = 'SUP001';`,
        a: `SELECT Plant_name, standard_price
FROM Plants 
JOIN Plant_Suppliers ON Plants.Plant_ID = Plant_Suppliers.Plant_ID
WHERE Supplier_ID = 'SUP001';`
    },
    {
        id: "nurs_q3", type: "SQL", marks: 5,
        q: "c. List each plant category code and the number of plants which belongs to each category. Exclude the plants that belongs to the plant category code 'ORNAMENT'.",
        solution: `SELECT Plant_Category_Code, COUNT(Plant_ID)
FROM Plants
WHERE Plant_Category_Code <> 'ORNAMENT'
GROUP BY Plant_Category_Code;`,
        a: `SELECT Plant_Category_Code, COUNT(Plant_ID)
FROM Plants
WHERE Plant_Category_Code <> 'ORNAMENT'
GROUP BY Plant_Category_Code;`
    },
    {
        id: "nurs_q4", type: "SQL", marks: 5,
        q: "d. List the plant name, nursery name and the quantity in stock.",
        solution: `SELECT Plant_name, Nursery_name, Quantity_in_stock
FROM Inventory 
JOIN Plants ON Inventory.Plant_ID = Plants.Plant_ID
JOIN Nurseries ON Plants.Nursery_ID = Nurseries.Nursery_ID;`,
        a: `SELECT Plant_name, Nursery_name, Quantity_in_stock
FROM Inventory 
JOIN Plants ON Inventory.Plant_ID = Plants.Plant_ID
JOIN Nurseries ON Plants.Nursery_ID = Nurseries.Nursery_ID;`
    },
    {
        id: "nurs_q5", type: "SQL", marks: 5,
        q: "e. Update the email of the supplier with id 'SUP002' to 'sohail@gmail.com'.",
        solution: `UPDATE Suppliers
SET Supplier_email = 'sohail@gmail.com'
WHERE Supplier_ID = 'SUP002';`,
        a: `UPDATE Suppliers
SET Supplier_email = 'sohail@gmail.com'
WHERE Supplier_ID = 'SUP002';`
    },
    {
        id: "nurs_q6", type: "SQL", marks: 5,
        q: "f. Delete the details of plant having id 'PLT009' from Plants relation.",
        solution: `DELETE FROM Plants
WHERE Plant_ID = 'PLT009';`,
        a: `DELETE FROM Plants
WHERE Plant_ID = 'PLT009';`
    },

    // --- Al Habeeb Saloon Section ---
    {
        id: "saloon_ctx", type: "SQL", isContext: true,
        q: "Al Habeeb Saloon Schema",
        a: (
            <div className="text-sm space-y-4 text-slate-400">
                <p>Al Habeeb Saloon stores information about client, staff, appointment, payment, hair style, staff job and saloon treatment.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">client</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">client_id</code> (PK)</li>
                            <li><code className="text-slate-200">client_fname</code>, <code className="text-slate-200">client_lname</code></li>
                            <li><code className="text-slate-200">gender</code>, <code className="text-slate-200">date_of_birth</code></li>
                            <li><code className="text-slate-200">client_phone</code>, <code className="text-slate-200">client_address</code></li>
                        </ul>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">staff</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">staff_id</code> (PK)</li>
                            <li><code className="text-slate-200">staff_name</code>, <code className="text-slate-200">staff_address</code></li>
                            <li><code className="text-slate-200">date_joined</code>, <code className="text-slate-200">date_left</code></li>
                            <li><code className="text-slate-200">staff_job_code</code> (FK)</li>
                        </ul>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">appointment</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">app_id</code> (PK)</li>
                            <li><code className="text-slate-200">app_date</code>, <code className="text-slate-200">app_time</code></li>
                            <li><code className="text-slate-200">client_id</code> (FK)</li>
                            <li><code className="text-slate-200">hair_style_code</code> (FK)</li>
                            <li><code className="text-slate-200">staff_id</code> (FK)</li>
                        </ul>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">payment</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">payment_id</code> (PK)</li>
                            <li><code className="text-slate-200">payment_date</code></li>
                            <li><code className="text-slate-200">amount_paid</code>, <code className="text-slate-200">amount_due</code></li>
                            <li><code className="text-slate-200">client_id</code> (FK)</li>
                        </ul>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">hair_style</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">hair_style_code</code> (PK)</li>
                            <li><code className="text-slate-200">hair_style_description</code></li>
                        </ul>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">staff_job</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">staff_job_code</code> (PK)</li>
                            <li><code className="text-slate-200">job_description</code></li>
                        </ul>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">saloon_treatment</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">treatment_code</code> (PK)</li>
                            <li><code className="text-slate-200">treatment_description</code></li>
                            <li><code className="text-slate-200">treatment_price</code></li>
                        </ul>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "saloon_q1", type: "SQL", marks: 2,
        q: "a. List all the details of male clients.",
        database: "Al Habeeb Saloon",
        solution: `SELECT * FROM client
WHERE gender = 'male';`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT * FROM client
WHERE gender = 'male';`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>SELECT *</strong>: Retrieve all information (columns).</li>
                        <li><strong>FROM client</strong>: Identify the <code className="text-slate-200">client</code> table as the source.</li>
                        <li><strong>WHERE gender = 'male'</strong>: Filter the clients to return only those who are male.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "saloon_q2", type: "SQL", marks: 4,
        q: "b. Display appointment date, client id and hair style description for all hair styles having code 'STR9'.",
        database: "Al Habeeb Saloon",
        solution: `SELECT a.app_date, a.client_id, b.hair_style_description
FROM appointment a
JOIN hair_style b ON a.hair_style_code = b.hair_style_code
WHERE b.hair_style_code = 'STR9';`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT a.app_date, a.client_id, b.hair_style_description
FROM appointment a
JOIN hair_style b ON a.hair_style_code = b.hair_style_code
WHERE b.hair_style_code = 'STR9';`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>SELECT</strong>: Choose the columns: appointment date, client ID, and hair style description.</li>
                        <li><strong>FROM ... JOIN</strong>: Join the <code className="text-slate-200">appointment</code> table (for dates and client IDs) with the <code className="text-slate-200">hair_style</code> table (for descriptions) using the common <code className="text-slate-200">hair_style_code</code>.</li>
                        <li><strong>WHERE</strong>: Filter specifically for the hair style code 'STR9'.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "saloon_q3", type: "SQL", marks: 4,
        q: "c. List each client id and the total number of appointments taken by that client for the hair style with code 'REB8'.",
        database: "Al Habeeb Saloon",
        solution: `SELECT client_id, COUNT(app_id)
FROM appointment
WHERE hair_style_code = 'REB8'
GROUP BY client_id;`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT client_id, COUNT(app_id)
FROM appointment
WHERE hair_style_code = 'REB8'
GROUP BY client_id;`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>SELECT</strong>: Retrieve the client ID and the count of their appointments.</li>
                        <li><strong>FROM appointment</strong>: Use the appointment table.</li>
                        <li><strong>WHERE total_cost &gt; 1000</strong>: Filter to keep only performances where the cost exceeds 1000.</li>
                        <li><strong>GROUP BY</strong>: Group the results by client ID to count appointments per client for that style.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "saloon_q4", type: "SQL", marks: 4,
        q: "d. Display the client id and the total amount paid by each client. Sort the results in the descending order of the total amount paid.",
        database: "Al Habeeb Saloon",
        solution: `SELECT client_id, SUM(amount_paid)
FROM payment
GROUP BY client_id
ORDER BY SUM(amount_paid) DESC;`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT client_id, SUM(amount_paid)
FROM payment
GROUP BY client_id
ORDER BY SUM(amount_paid) DESC;`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>SUM(amount_paid)</strong>: Calculate the total payment for each group.</li>
                        <li><strong>GROUP BY client_id</strong>: Group payments by the client who made them.</li>
                        <li><strong>ORDER BY ... DESC</strong>: Sort the final list so the client with the highest total payment appears first.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "saloon_q5", type: "SQL", marks: 4,
        q: "e. Display the client id and the total amount due by each client. Include only the payments if the total amount due is greater than 125.",
        database: "Al Habeeb Saloon",
        solution: `SELECT client_id, SUM(amount_due)
FROM payment
GROUP BY client_id
HAVING SUM(amount_due) > 125;`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT client_id, SUM(amount_due)
FROM payment
GROUP BY client_id
HAVING SUM(amount_due) > 125;`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>GROUP BY</strong>: Group auditions by performer code.</li>
                        <li><strong>HAVING SUM(amount_due) &gt; 125</strong>: This checks the calculated sum and keeps the group only if it's strictly greater than 125.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "saloon_q6", type: "SQL", marks: 5,
        q: "f. Display the staff name, staff address and the job description where staff job code is 'HR'.",
        database: "Al Habeeb Saloon",
        solution: `SELECT a.staff_name, a.staff_address, b.job_description
FROM staff a
JOIN staff_job b ON a.staff_job_code = b.staff_job_code
WHERE a.staff_job_code = 'HR';`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT a.staff_name, a.staff_address, b.job_description
FROM staff a
JOIN staff_job b ON a.staff_job_code = b.staff_job_code
WHERE a.staff_job_code = 'HR';`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>SELECT</strong>: Get staff name, address, and their job description.</li>
                        <li><strong>JOIN</strong>: Connect the <code className="text-slate-200">staff</code> table with the <code className="text-slate-200">staff_job</code> table (which holds job descriptions).</li>
                        <li><strong>WHERE</strong>: Filter for the job code 'HR'.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "saloon_q7", type: "SQL", marks: 4,
        q: "g. Increase the treatment price of the saloon treatment having code 'TR002' to 50%.",
        database: "Al Habeeb Saloon",
        solution: `UPDATE saloon_treatment
SET treatment_price = treatment_price + (treatment_price * 50) / 100
WHERE treatment_code = 'TR002';`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`UPDATE saloon_treatment
SET treatment_price = treatment_price + (treatment_price * 50) / 100
WHERE treatment_code = 'TR002';`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>UPDATE</strong>: Modify the <code className="text-slate-200">saloon_treatment</code> table.</li>
                        <li><strong>SET</strong>: Calculate the new price. <code className="text-slate-200">treatment_price * 50 / 100</code> calculates 50% of the price, which is then added to the original price.</li>
                        <li><strong>WHERE</strong>: Apply this change only to the treatment with code 'TR002'.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "saloon_q8", type: "SQL", marks: 3,
        q: "h. Remove the hair style with code 'STR9'.",
        database: "Al Habeeb Saloon",
        solution: `DELETE FROM hair_style
WHERE hair_style_code = 'STR9';`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`DELETE FROM hair_style
WHERE hair_style_code = 'STR9';`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>DELETE FROM</strong>: Remove a row from the <code className="text-slate-200">hair_style</code> table.</li>
                        <li><strong>WHERE</strong>: Specify exactly which row(s) to delete (hair style code 'STR9').</li>
                    </ul>
                </div>
            </div>
        )
    },

    // --- Muscat Opera House Section ---
    {
        id: "opera_ctx", type: "SQL", isContext: true,
        q: "Muscat Opera House Schema",
        a: (
            <div className="text-sm space-y-4 text-slate-400">
                <p>Muscat Opera House stores information about client, performance, performer, skill, performer skill, audition, and audition outcomes.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">client</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">client_id</code> (PK)</li>
                            <li><code className="text-slate-200">client_name</code>, <code className="text-slate-200">gender</code></li>
                            <li><code className="text-slate-200">date_of_birth</code>, <code className="text-slate-200">client_phone</code></li>
                            <li><code className="text-slate-200">client_address</code></li>
                        </ul>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">performance</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">performance_id</code> (PK)</li>
                            <li><code className="text-slate-200">performance_name</code></li>
                            <li><code className="text-slate-200">performance_start_date</code>, <code className="text-slate-200">end_date</code></li>
                            <li><code className="text-slate-200">performance_location</code>, <code className="text-slate-200">total_cost</code></li>
                            <li><code className="text-slate-200">audition_id</code> (FK)</li>
                        </ul>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">performer</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">performer_code</code> (PK)</li>
                            <li><code className="text-slate-200">performer_name</code>, <code className="text-slate-200">performer_phone</code></li>
                            <li><code className="text-slate-200">performer_address</code>, <code className="text-slate-200">performer_gender</code></li>
                        </ul>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">skill & performer_Skill</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">skill_code</code> (PK), <code className="text-slate-200">skill_name</code></li>
                            <li><code className="text-slate-200">performer_code</code> (FK), <code className="text-slate-200">skill_code</code> (FK)</li>
                        </ul>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">audition</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">audition_id</code> (PK)</li>
                            <li><code className="text-slate-200">audition_start_date</code>, <code className="text-slate-200">end_date</code></li>
                            <li><code className="text-slate-200">audition_location</code></li>
                            <li><code className="text-slate-200">client_id</code> (FK), <code className="text-slate-200">performer_code</code> (FK)</li>
                            <li><code className="text-slate-200">audition_outcome_code</code> (FK)</li>
                        </ul>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">audition_Outcome</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">audition_outcome_code</code> (PK)</li>
                            <li><code className="text-slate-200">audition_outcome_name</code></li>
                        </ul>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "opera_q1", type: "SQL", marks: 2,
        q: "a) List the details of performers who are female.",
        database: "Muscat Opera House",
        solution: `SELECT *
FROM performer
WHERE performer_gender = 'F';`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT *
FROM performer
WHERE performer_gender = 'F';`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>SELECT *</strong>: Retrieve all columns.</li>
                        <li><strong>FROM performer</strong>: Use the <code className="text-slate-200">performer</code> table.</li>
                        <li><strong>WHERE</strong>: Filter for rows where <code className="text-slate-200">performer_gender</code> is 'F' (Female).</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "opera_q2", type: "SQL", marks: 5,
        q: "b) Display the names of performers who have the skill 'Ballet'.",
        database: "Muscat Opera House",
        solution: `SELECT performer_name
FROM performer
JOIN performer_skill ON performer.performer_code = performer_skill.performer_code
JOIN skill ON performer_skill.skill_code = skill.skill_code
WHERE skill_name = 'Ballet';`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT performer_name
FROM performer
JOIN performer_skill ON performer.performer_code = performer_skill.performer_code
JOIN skill ON performer_skill.skill_code = skill.skill_code
WHERE skill_name = 'Ballet';`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>SELECT</strong>: Retrieve just the performer name.</li>
                        <li><strong>JOINs</strong>: Link <code className="text-slate-200">performer</code> to <code className="text-slate-200">performer_skill</code>, and then to <code className="text-slate-200">skill</code> to resolve the skill names.</li>
                        <li><strong>WHERE</strong>: Filter for the skill name 'Ballet'.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "opera_q3", type: "SQL", marks: 4,
        q: "c) List each client id and the total number of auditions attended by that client which ends on or after '31-03-2021'.",
        database: "Muscat Opera House",
        solution: `SELECT client_id, COUNT(audition_id)
FROM audition
WHERE audition_end_date >= '2021-03-31'
GROUP BY client_id;`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT client_id, COUNT(audition_id)
FROM audition
WHERE audition_end_date >= '2021-03-31'
GROUP BY client_id;`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>SELECT</strong>: Client ID and count of auditions.</li>
                        <li><strong>WHERE</strong>: Filter auditions ending on or after March 31, 2021.</li>
                        <li><strong>GROUP BY</strong>: Group by client ID to count per client.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "opera_q4", type: "SQL", marks: 4,
        q: "d) Display the performer code and the total number of skills of the performer. Sort the results in the descending order of the number of skills.",
        database: "Muscat Opera House",
        solution: `SELECT performer_code, COUNT(skill_code)
FROM performer_skill
GROUP BY performer_code
ORDER BY COUNT(skill_code) DESC;`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT performer_code, COUNT(skill_code)
FROM performer_skill
GROUP BY performer_code
ORDER BY COUNT(skill_code) DESC;`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>SELECT</strong>: Performer code and count of skills.</li>
                        <li><strong>FROM</strong>: Use the <code className="text-slate-200">performer_skill</code> linking table.</li>
                        <li><strong>GROUP BY</strong>: Group by performer to count their skills.</li>
                        <li><strong>ORDER BY ... DESC</strong>: Sort by the count descending (most skilled first).</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "opera_q5", type: "SQL", marks: 4,
        q: "e) Display the performer code and the number of auditions. Include only the performers if the number of auditions is greater than 5.",
        database: "Muscat Opera House",
        solution: `SELECT performer_code, COUNT(audition_id)
FROM audition
GROUP BY performer_code
HAVING COUNT(audition_id) > 5;`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT performer_code, COUNT(audition_id)
FROM audition
GROUP BY performer_code
HAVING COUNT(audition_id) > 5;`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>GROUP BY</strong>: Group auditions by performer code.</li>
                        <li><strong>HAVING</strong>: Filter groups where the count of auditions is strictly greater than 5.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "opera_q6", type: "SQL", marks: 5,
        q: "f) Display the performer name, audition start date, audition end date and audition outcome name.",
        database: "Muscat Opera House",
        solution: `SELECT performer_name, audition_start_date, audition_end_date, audition_outcome_name
FROM performer 
JOIN audition ON performer.performer_code = audition.performer_code
JOIN audition_outcome ON audition.audition_outcome_code = audition_outcome.audition_outcome_code;`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT performer_name, audition_start_date, audition_end_date, audition_outcome_name
FROM performer 
JOIN audition ON performer.performer_code = audition.performer_code
JOIN audition_outcome ON audition.audition_outcome_code = audition_outcome.audition_outcome_code;`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>SELECT</strong>: Retrieve relevant details.</li>
                        <li><strong>JOINs</strong>: Link <code className="text-slate-200">performer</code> to <code className="text-slate-200">audition</code>, then link <code className="text-slate-200">audition</code> to <code className="text-slate-200">audition_outcome</code> to get the outcome name.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "opera_q7", type: "SQL", marks: 4,
        q: "g) Increase the total cost of performances to 5% having Muscat as the performance location.",
        database: "Muscat Opera House",
        solution: `UPDATE performance
SET total_cost = total_cost + (total_cost * 5) / 100
WHERE performance_location = 'Muscat';`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`UPDATE performance
SET total_cost = total_cost + (total_cost * 5) / 100
WHERE performance_location = 'Muscat';`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>UPDATE</strong>: Modify the <code className="text-slate-200">performance</code> table.</li>
                        <li><strong>SET</strong>: Add 5% to the existing total cost.</li>
                        <li><strong>WHERE</strong>: Apply only to performances in 'Muscat'.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "opera_q8", type: "SQL", marks: 3,
        q: "h) Remove the auditions, which ended on 30-10-2021.",
        database: "Muscat Opera House",
        solution: `DELETE FROM audition
WHERE audition_end_date = '2021-10-30';`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`DELETE FROM audition
WHERE audition_end_date = '2021-10-30';`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>DELETE FROM</strong>: Remove a row from <code className="text-slate-200">audition</code>.</li>
                        <li><strong>WHERE</strong>: Identify rows where the end date is exactly Oct 30, 2021.</li>
                    </ul>
                </div>
            </div>
        )
    },

    // --- Adrak Construction Section ---
    {
        id: "adrak_ctx", type: "SQL", isContext: true,
        q: "Adrak Construction Schema",
        a: (
            <div className="text-sm space-y-4 text-slate-400">
                <p>Adrak Construction company stores information about Client, Project, Staff, Project Type, Services, and their relationships.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Client</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">client_id</code> (PK)</li>
                            <li><code className="text-slate-200">client_name</code></li>
                            <li><code className="text-slate-200">gender</code></li>
                            <li><code className="text-slate-200">date_of_birth</code></li>
                            <li><code className="text-slate-200">client_phone</code></li>
                            <li><code className="text-slate-200">client_address</code></li>
                        </ul>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Project</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">project_id</code> (PK)</li>
                            <li><code className="text-slate-200">project_name</code></li>
                            <li><code className="text-slate-200">project_start_date</code></li>
                            <li><code className="text-slate-200">project_end_date</code></li>
                            <li><code className="text-slate-200">project_amount</code></li>
                            <li><code className="text-slate-200">client_id</code> (FK to Client)</li>
                            <li><code className="text-slate-200">project_type_code</code> (FK to ProjectType)</li>
                        </ul>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Staff</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">staff_code</code> (PK)</li>
                            <li><code className="text-slate-200">staff_name</code></li>
                            <li><code className="text-slate-200">staff_phone</code></li>
                            <li><code className="text-slate-200">staff_address</code></li>
                        </ul>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">ProjectType</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">project_type_code</code> (PK)</li>
                            <li><code className="text-slate-200">project_type_name</code></li>
                            <li><code className="text-slate-200">project_type_description</code></li>
                        </ul>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">StaffOnProject</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">staff_on_project_id</code> (PK)</li>
                            <li><code className="text-slate-200">staff_code</code> (FK to Staff)</li>
                            <li><code className="text-slate-200">project_id</code> (FK to Project)</li>
                            <li><code className="text-slate-200">staff_role</code></li>
                            <li><code className="text-slate-200">start_date</code></li>
                            <li><code className="text-slate-200">end_date</code></li>
                        </ul>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                        <strong className="text-amber-300 block mb-1">Service</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">service_code</code> (PK)</li>
                            <li><code className="text-slate-200">service_name</code></li>
                        </ul>
                        <strong className="text-amber-300 block mb-1 mt-2">ServicesOnProject</strong>
                        <ul className="list-disc ml-4">
                            <li><code className="text-slate-200">service_code</code> (FK to Service)</li>
                            <li><code className="text-slate-200">project_id</code> (FK to Project)</li>
                        </ul>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "adrak_q1", type: "SQL", marks: 2,
        q: "a. List all the details of male clients.",
        database: "Adrak Construction",
        solution: `SELECT *
FROM Client
WHERE gender = 'M';`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT *
FROM Client
WHERE gender = 'M';`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>SELECT *</strong>: This clause specifies that all columns from the result set should be returned.</li>
                        <li><strong>FROM Client</strong>: This indicates that the query will retrieve data from the <code className="text-slate-200">Client</code> table.</li>
                        <li><strong>WHERE gender = 'M'</strong>: This is the filtering condition. It restricts the results to only those rows where the <code className="text-slate-200">gender</code> column has a value of 'M' (for male).</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "adrak_q2", type: "SQL", marks: 4,
        q: "b. Display project name and the code of the staff who work in the project whose project amount is greater than 1000.",
        solution: `SELECT P.project_name, SOP.staff_code
FROM Project P
JOIN StaffOnProject SOP ON P.project_id = SOP.project_id
WHERE P.project_amount > 1000;`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT P.project_name, SOP.staff_code
FROM Project P
JOIN StaffOnProject SOP ON P.project_id = SOP.project_id
WHERE P.project_amount > 1000;`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>SELECT P.project_name, SOP.staff_code</strong>: This selects the project name from the <code className="text-slate-200">Project</code> table (aliased as P) and the staff code from the <code className="text-slate-200">StaffOnProject</code> table (aliased as SOP).</li>
                        <li><strong>FROM Project P JOIN StaffOnProject SOP ON P.project_id = SOP.project_id</strong>: This joins the <code className="text-slate-200">Project</code> table with the <code className="text-slate-200">StaffOnProject</code> table using their common <code className="text-slate-200">project_id</code>. Aliases (P and SOP) are used for brevity.</li>
                        <li><strong>WHERE P.project_amount &gt; 1000</strong>: This filters the joined results to include only those projects where the <code className="text-slate-200">project_amount</code> is greater than 1000.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "adrak_q3", type: "SQL", marks: 4,
        q: "c. List each client id and the total number of projects owned by that client. Exclude the project ended before 31-12-2020.",
        solution: `SELECT client_id, COUNT(project_id) AS TotalProjects
FROM Project
WHERE project_end_date >= '2020-12-31'
GROUP BY client_id;`,
        a: (
            <div className="space-y-3">
                <SqlBlock code={`SELECT client_id, COUNT(project_id) AS TotalProjects
FROM Project
WHERE project_end_date >= '2020-12-31'
GROUP BY client_id;`} />
                <div className="text-sm text-slate-300">
                    <strong className="text-indigo-400 block mb-1">Step-by-step Explanation:</strong>
                    <ul className="list-decimal ml-5 space-y-1">
                        <li><strong>SELECT client_id, COUNT(project_id) AS TotalProjects</strong>: This selects the <code className="text-slate-200">client_id</code> and counts the number of <code className="text-slate-200">project_id</code>s for each client, aliasing the count as <code className="text-slate-200">TotalProjects</code>.</li>
                        <li><strong>FROM Project</strong>: Specifies that the data is retrieved from the <code className="text-slate-200">Project</code> table.</li>
                        <li><strong>WHERE project_end_date &gt;= '2020-12-31'</strong>: This filters out projects that ended before December 31, 2020, keeping only those that ended on or after this date.</li>
                        <li><strong>GROUP BY client_id</strong>: This groups the results by <code className="text-slate-200">client_id</code>, so the <code className="text-slate-200">COUNT</code> function operates on each client's group of projects.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "adrak_q4", type: "SQL", marks: 4,
        q: "d. Display the project id and the total number of services made for that project. Sort the results In the ascending order of the number of services.",
        solution: `SELECT project_id, COUNT(service_code)
FROM ServicesOnProject
GROUP BY project_id
ORDER BY COUNT(service_code) ASC;`,
        a: `SELECT project_id, COUNT(service_code)
FROM ServicesOnProject
GROUP BY project_id
ORDER BY COUNT(service_code) ASC;`
    },
    {
        id: "adrak_q5", type: "SQL", marks: 4,
        q: "e. Display the project type code and the number of projects of that type. Include only such project types if the number of projects in that type is greater than 10.",
        solution: `SELECT project_type_code, COUNT(project_id)
FROM Project
GROUP BY project_type_code
HAVING COUNT(project_id) > 10;`,
        a: `SELECT project_type_code, COUNT(project_id)
FROM Project
GROUP BY project_type_code
HAVING COUNT(project_id) > 10;`
    },
    {
        id: "adrak_q6", type: "SQL", marks: 5,
        q: "f. Display the project name, staff name and staff role of all projects.",
        solution: `SELECT project_name, staff_name, staff_role
FROM Project 
JOIN StaffOnProject ON Project.project_id = StaffOnProject.project_id
JOIN Staff ON Staff.staff_code = StaffOnProject.staff_code;`,
        a: `SELECT project_name, staff_name, staff_role
FROM Project 
JOIN StaffOnProject ON Project.project_id = StaffOnProject.project_id
JOIN Staff ON Staff.staff_code = StaffOnProject.staff_code;`
    },
    {
        id: "adrak_q7", type: "SQL", marks: 4,
        q: "g. Decrease the amount of projects having project type code COVED to 1%.",
        solution: `UPDATE Project
SET project_amount = project_amount - (project_amount / 100)
WHERE project_type_code = 'COVED';`,
        a: `UPDATE Project
SET project_amount = project_amount - (project_amount / 100)
WHERE project_type_code = 'COVED';`
    },
    {
        id: "adrak_q8", type: "SQL", marks: 3,
        q: "h. Remove the projects which ended on 31-12-2020.",
        solution: `DELETE FROM Project
WHERE project_end_date = '2020-12-31';`,
        a: `DELETE FROM Project
WHERE project_end_date = '2020-12-31';`
    },

    // --- MongoDB Section ---
    {
        id: "mongo_ctx", type: "MongoDB", isContext: true,
        q: "Vehicle Collection Sample",
        a: (
            <div className="text-sm space-y-2 font-mono text-emerald-100/80 bg-slate-900/50 p-4 rounded border border-emerald-500/20">
                <p>{`{`}</p>
                <div className="pl-4">
                    <p>"reg_number": "H2563",</p>
                    <p>"model": {`{`}</p>
                    <div className="pl-4">
                        <p>"model_code": "23696",</p>
                        <p>"model_name": "BMW X5",</p>
                        <p>"manufacturer": "BMW"</p>
                    </div>
                    <p>{`}`},</p>
                    <p>"daily_hire_rate": 15,</p>
                    <p>"color": "Red",</p>
                    <p>"engine_size": "2993 cc",</p>
                    <p>"current_mileage": "21 mpg",</p>
                    <p>"booking_details": [</p>
                    <div className="pl-4">
                        <p>{`{ "booking_id": "BK001", "customer_id": "CUS01", "date_from": ISODate("..."), "date_to": ... },`}</p>
                        <p>{`{ "booking_id": "BK002", "customer_id": "CUS21", ... }`}</p>
                    </div>
                    <p>]</p>
                </div>
                <p>{`}`}</p>
            </div>
        )
    },
    {
        id: "mg_q1", type: "MongoDB", marks: 2,
        q: "a. Find all documents in the vehicle collection.",
        solution: `db.vehicle.find()`,
        database: "db",
        collection: "vehicle",
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.vehicle.find();
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    <ul className="list-disc ml-5 space-y-1">
                        <li><code className="text-slate-200">db.vehicle</code>: Targets the 'vehicle' collection.</li>
                        <li><code className="text-slate-200">.find()</code>: Retrieves <strong>all</strong> documents in the collection without any filter conditions.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "mg_q2", type: "MongoDB", marks: 4,
        q: "b. Find any document from the vehicle collection where the daily hire rate is 15.",
        solution: `db.vehicle.findOne({ "daily_hire_rate": 15 })`,
        database: "db",
        collection: "vehicle",
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.vehicle.findOne(&#123; "daily_hire_rate": &#123; $eq: 15 &#125; &#125;);
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    <ul className="list-disc ml-5 space-y-1">
                        <li><code className="text-slate-200">.findOne(...)</code>: Returns only the <strong>first</strong> document that matches.</li>
                        <li><code className="text-slate-200">"daily_hire_rate"</code>: The field to filter by.</li>
                        <li><code className="text-slate-200">$eq: 15</code>: Selects documents where the value <strong>equals</strong> 15.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "mg_q3", type: "MongoDB", marks: 4,
        q: "c. Find all the booking documents made by customer CUS21.",
        solution: `db.vehicle.find({ "booking_details.customer_id": "CUS21" })`,
        database: "db",
        collection: "vehicle",
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.vehicle.find(&#123; "booking_details.customer_id": "CUS21" &#125;);
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    <ul className="list-disc ml-5 space-y-1">
                        <li><code className="text-slate-200">"booking_details.customer_id"</code>: Uses <strong>dot notation</strong> to access a field inside an object or array of objects.</li>
                        <li>Here, it checks if <em>any</em> object in the <code className="text-slate-200">booking_details</code> array has a <code className="text-slate-200">customer_id</code> of "CUS21".</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "mg_q4", type: "MongoDB", marks: 5,
        q: "d. Find the number of vehicles manufactured by BMW in the collection.",
        solution: `db.vehicle.find({ "model.manufacturer": "BMW" }).count()`,
        database: "db",
        collection: "vehicle",
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.vehicle.find(&#123; "model.manufacturer": "BMW" &#125;).count();
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    <ul className="list-disc ml-5 space-y-1">
                        <li><code className="text-slate-200">"model.manufacturer"</code>: Accesses the nested 'manufacturer' field within the 'model' object.</li>
                        <li><code className="text-slate-200">.count()</code>: Returns the <strong>number</strong> of documents matching the query instead of the documents themselves.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "mg_q5", type: "MongoDB", marks: 5,
        q: "e. Find all the details of any white color vehicle with daily hire rate 15 or less.",
        solution: `db.vehicle.findOne({ "color": "white", "daily_hire_rate": { $le: 15 } })`,
        database: "db",
        collection: "vehicle",
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    <pre>db.vehicle.findOne(&#123;{"\n"}  "color": "white",{"\n"}  "daily_hire_rate": &#123; $le: 15 &#125;{"\n"}&#125;);</pre>
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    <ul className="list-disc ml-5 space-y-1">
                        <li><code className="text-slate-200">"color": "white"</code>: First condition (Equality).</li>
                        <li><code className="text-slate-200">$le: 15</code>: Second condition (Less than or equal to 15).</li>
                        <li>Multiple fields in the query object imply an <strong>AND</strong> relationship.</li>
                    </ul>
                </div>
            </div>
        )
    },

    // --- Event Section ---
    {
        id: "mg_event_ctx", type: "MongoDB", isContext: true,
        q: "Event Reservation Database Schema",
        a: (
            <div className="text-sm space-y-4 text-slate-400">
                <p>Database: <code className="text-amber-400">db</code>, Collection: <code className="text-amber-400">event</code></p>
                <div className="bg-slate-800/50 p-3 rounded border border-slate-700 font-mono text-xs overflow-x-auto">
                    <pre>{`{
  "event_id": "EV001",
  "event_type": {
    "event_type_code": "SEM",
    "event_type_name": "Seminar",
    "event_type_description": "A one-day seminar"
  },
  "event_name": "Matlab seminar",
  "event_start_date": ISODate("2020-01-10T08:00:00z"),
  "event_end_date": ISODate("2020-01-10T10:00:00z"),
  "venue": "Building 2430",
  "reservation_details": [
    { "reservation_id": "RS001", "customer_id": "CUS01", "reservation_status": "Confirmed" },
    { "reservation_id": "RS002", "customer_id": "CUS05", "reservation_status": "Not Confirmed" }
  ]
}`}</pre>
                </div>
            </div>
        )
    },
    {
        id: "mg_event_1", type: "MongoDB", marks: 2,
        q: "a. Find all documents in the event collection.",
        solution: `db.event.find()`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.event.find();
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Retrieves all documents from the <code className="text-slate-200">event</code> collection.
                </div>
            </div>
        )
    },
    {
        id: "mg_event_2", type: "MongoDB", marks: 4,
        q: "b. Find any document from the event collection where the venue is 'Building 222'.",
        solution: `db.event.findOne({ "venue": "Building 222" })`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.event.findOne(&#123; "venue": "Building 222" &#125;);
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    uses <code className="text-slate-200">findOne</code> to get the <strong>first</strong> matching document where the venue is "Building 222".
                </div>
            </div>
        )
    },
    {
        id: "mg_event_3", type: "MongoDB", marks: 4,
        q: "c. Find all the reservation documents made by customer CUS05.",
        solution: `db.event.find({ "reservation_details.customer_id": "CUS05" })`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.event.find(&#123; "reservation_details.customer_id": "CUS05" &#125;);
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Uses <strong>dot notation</strong> to search within the <code className="text-slate-200">reservation_details</code> array for any object containing <code className="text-slate-200">customer_id: "CUS05"</code>.
                </div>
            </div>
        )
    },
    {
        id: "mg_event_4", type: "MongoDB", marks: 5,
        q: "d. Find the number of events of type name 'Workshop' in the collection.",
        solution: `db.event.find({ "event_type.event_type_name": "Workshop" }).count()`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.event.find(&#123; "event_type.event_type_name": "Workshop" &#125;).count();
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    <ul className="list-disc ml-5 space-y-1">
                        <li><code className="text-slate-200">"event_type.event_type_name"</code>: Targets the nested field.</li>
                        <li><code className="text-slate-200">.count()</code>: Counts the total results.</li>
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "mg_event_5", type: "MongoDB", marks: 5,
        q: "e. Find all the details of Matlab seminar conducted on 2020-01-10T08:00:00z.",
        solution: `db.event.find({ "event_name": "Matlab seminar", "event_start_date": ISODate("2020-01-10T08:00:00z") })`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    <pre>db.event.find(&#123;{"\n"}  "event_name": "Matlab seminar",{"\n"}  "event_start_date": ISODate("2020-01-10T08:00:00z"){"\n"}&#125;);</pre>
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Finds documents that match <strong>both</strong> the event name AND the specific ISO date.
                </div>
            </div>
        )
    },

    // --- Hall Section ---
    {
        id: "mg_hall_ctx", type: "MongoDB", isContext: true,
        q: "Hall Database Schema",
        a: (
            <div className="text-sm space-y-4 text-slate-400">
                <p>Database: <code className="text-amber-400">db</code>, Collection: <code className="text-amber-400">hall</code></p>
                <div className="bg-slate-800/50 p-3 rounded border border-slate-700 font-mono text-xs overflow-x-auto">
                    <pre>{`{
  "hall_code": "H01",
  "details": {
    "hall_name": "Party Center",
    "rent": 150,
    "capacity": 500
  },
  "booking": [
    { "booking_id": 1, "customer_id": 111, "email": "marwan@gmail.com", "booking_for_date": ISODate("2022-12-09T08:00:00z") },
    { "booking_id": 5, "customer_id": 777, "email": "khalid@gmail.com", "booking_for_date": ISODate("2022-12-20T08:00:00z") }
  ]
}`}</pre>
                </div>
            </div>
        )
    },
    {
        id: "mg_hall_1", type: "MongoDB", marks: 2,
        q: "a. Find all documents in the hall collection.",
        solution: `db.hall.find()`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.hall.find();
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Selects all documents from the <code className="text-slate-200">hall</code> collection.
                </div>
            </div>
        )
    },
    {
        id: "mg_hall_2", type: "MongoDB", marks: 4,
        q: "b. Find any document from the hall collection where the rent is 100.",
        solution: `db.hall.findOne({ "details.rent": 100 })`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.hall.findOne(&#123; "details.rent": 100 &#125;);
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Finds a single document where the nested field <code className="text-slate-200">details.rent</code> is exactly 100.
                </div>
            </div>
        )
    },
    {
        id: "mg_hall_3", type: "MongoDB", marks: 4,
        q: "c. Find the booking details of customer with id 777.",
        solution: `db.hall.find({ "booking.customer_id": 777 })`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.hall.find(&#123; "booking.customer_id": 777 &#125;);
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Searches the <code className="text-slate-200">booking</code> array for an object with <code className="text-slate-200">customer_id</code> equal to 777.
                </div>
            </div>
        )
    },
    {
        id: "mg_hall_4", type: "MongoDB", marks: 5,
        q: "d. Find the number of halls having capacity of 500 in the collection.",
        solution: `db.hall.find({ "details.capacity": 500 }).count()`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.hall.find(&#123; "details.capacity": 500 &#125;).count();
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Filters by capacity 500 and returns the count of matching halls.
                </div>
            </div>
        )
    },
    {
        id: "mg_hall_5", type: "MongoDB", marks: 5,
        q: "e. Find all the details of halls where the booking for date is before 30-12-2022.",
        solution: `db.hall.find({ "booking.booking_for_date": { $lt: ISODate("2022-12-30") } })`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.hall.find(&#123; "booking.booking_for_date": &#123; $lt: ISODate("2022-12-30") &#125; &#125;);
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    <ul className="list-disc ml-5 space-y-1">
                        <li><code className="text-slate-200">"booking.booking_for_date"</code>: Targets date field in booking array.</li>
                        <li><code className="text-slate-200">$lt</code>: "Less Than" operator to find dates before Dec 30, 2022.</li>
                    </ul>
                </div>
            </div>
        )
    },

    // --- Project Section ---
    {
        id: "mg_proj_ctx", type: "MongoDB", isContext: true,
        q: "Project Database Schema",
        a: (
            <div className="text-sm space-y-4 text-slate-400">
                <p>Database: <code className="text-amber-400">db</code>, Collection: <code className="text-amber-400">project</code></p>
                <div className="bg-slate-800/50 p-3 rounded border border-slate-700 font-mono text-xs overflow-x-auto">
                    <pre>{`{
  "projectCode": "PJ03",
  "projectName": "Flight Reservation",
  "client": { "clientID": 1, "clientName": "Al Azal", "clientCountry": "Oman", "clientType": "Company" },
  "projectDescription": "Android system...",
  "projectDuration": 2,
  "projectStatus": "On-going",
  "projectAmt": 5000
}`}</pre>
                </div>
            </div>
        )
    },
    {
        id: "mg_proj_1", type: "MongoDB", marks: 2,
        q: "a. Find all the documents in the project collection.",
        solution: `db.project.find()`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.project.find();
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Returns all documents in the <code className="text-slate-200">project</code> collection.
                </div>
            </div>
        )
    },
    {
        id: "mg_proj_2", type: "MongoDB", marks: 4,
        q: "b. Find all the documents from the project collection where the status is 'On-going'.",
        solution: `db.project.find({ "projectStatus": "On-going" })`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.project.find(&#123; "projectStatus": "On-going" &#125;);
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Filters projects where the status is exactly "On-going".
                </div>
            </div>
        )
    },
    {
        id: "mg_proj_3", type: "MongoDB", marks: 4,
        q: "c. Find documents where duration is 1 and status is Completed.",
        solution: `db.project.find({ "projectDuration": 1, "projectStatus": "Completed" })`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.project.find(&#123; "projectDuration": 1, "projectStatus": "Completed" &#125;);
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Finds projects matching <strong>both</strong> criteria: duration is 1 AND status is "Completed".
                </div>
            </div>
        )
    },
    {
        id: "mg_proj_4", type: "MongoDB", marks: 5,
        q: "d. Find documents where client country is Oman and client type is Individual.",
        solution: `db.project.find({ "client.clientCountry": "Oman", "client.clientType": "Individual" })`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.project.find(&#123; "client.clientCountry": "Oman", "client.clientType": "Individual" &#125;);
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Uses dot notation to filter by two fields within the <code className="text-slate-200">client</code> object simultaneously.
                </div>
            </div>
        )
    },
    {
        id: "mg_proj_5", type: "MongoDB", marks: 5,
        q: "e. Find details of project with client type Company and amount less than 6000.",
        solution: `db.project.findOne({ "client.clientType": "Company", "projectAmt": { $lt: 6000 } })`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    <pre>db.project.findOne(&#123;{"\n"}  "client.clientType": "Company",{"\n"}  "projectAmt": &#123; $lt: 6000 &#125;{"\n"}&#125;);</pre>
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    <ul className="list-disc ml-5 space-y-1">
                        <li><code className="text-slate-200">findOne</code>: Returns a single document.</li>
                        <li><code className="text-slate-200">$lt: 6000</code>: Checks if <code className="text-slate-200">projectAmt</code> is less than 6000.</li>
                    </ul>
                </div>
            </div>
        )
    },

    // --- Movie Section ---
    {
        id: "mg_movie_ctx", type: "MongoDB", isContext: true,
        q: "Movie Database Schema",
        a: (
            <div className="text-sm space-y-4 text-slate-400">
                <p>Database: <code className="text-amber-400">db</code>, Collection: <code className="text-amber-400">movie</code></p>
                <div className="bg-slate-800/50 p-3 rounded border border-slate-700 font-mono text-xs overflow-x-auto">
                    <pre>{`{
  "movie_id": "mv2",
  "details": {
    "movie_name": "Happy life",
    "movie_type": "Comedy",
    "showing_from_date": ISODate("2022-04-01T08:00:00z"),
    "showing_to_date": ISODate("2022-04-15T08:00:00z")
  },
  "movie_rating": 5,
  "booking": [
     { "booking_id": 100, "customer_id": "231", "no_of_tickets": 4 ... }
  ]
}`}</pre>
                </div>
            </div>
        )
    },
    {
        id: "mg_movie_1", type: "MongoDB", marks: 2,
        q: "a. Find all documents in the movie collection.",
        solution: `db.movie.find()`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.movie.find();
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Retrieves all documents in the <code className="text-slate-200">movie</code> collection.
                </div>
            </div>
        )
    },
    {
        id: "mg_movie_2", type: "MongoDB", marks: 4,
        q: "b. Find any document from the movie collection where the movie rating is 5.",
        solution: `db.movie.findOne({ "movie_rating": 5 })`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.movie.findOne(&#123; "movie_rating": 5 &#125;);
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Finds the <strong>first</strong> movie document where the <code className="text-slate-200">movie_rating</code> is 5.
                </div>
            </div>
        )
    },
    {
        id: "mg_movie_3", type: "MongoDB", marks: 4,
        q: "c. Find the booking details of customer with id 377.",
        solution: `db.movie.find({ "booking.customer_id": 377 })`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.movie.find(&#123; "booking.customer_id": 377 &#125;);
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Checks the <code className="text-slate-200">booking</code> array for any object containing <code className="text-slate-200">customer_id: 377</code>. Note that in the query, integers (377) and strings ("377") matter; here we assume the schema matches.
                </div>
            </div>
        )
    },
    {
        id: "mg_movie_4", type: "MongoDB", marks: 5,
        q: "d. Find the number of movies having type 'Comedy' in the collection.",
        solution: `db.movie.find({ "details.movie_type": "Comedy" }).count()`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.movie.find(&#123; "details.movie_type": "Comedy" &#125;).count();
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Filters by the nested field <code className="text-slate-200">details.movie_type</code> and returns the count.
                </div>
            </div>
        )
    },
    {
        id: "mg_movie_5", type: "MongoDB", marks: 5,
        q: "e. Find movies where showing to date is before 01-09-2022.",
        solution: `db.movie.findOne({ "details.showing_to_date": { $lte: ISODate("2021-09-01T00:00:00z") } })`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.movie.findOne(&#123; "details.showing_to_date": &#123; $lte: ISODate("2021-09-01T00:00:00z") &#125; &#125;);
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    <ul className="list-disc ml-5 space-y-1">
                        <li><code className="text-slate-200">"details.showing_to_date"</code>: Target date field.</li>
                        <li><code className="text-slate-200">$lte</code>: "Less Than or Equal" operator for dates before or on Sep 1, 2021.</li>
                    </ul>
                </div>
            </div>
        )
    },

    // --- Incident Section ---
    {
        id: "mg_inc_ctx", type: "MongoDB", isContext: true,
        q: "Incident Database Schema",
        a: (
            <div className="text-sm space-y-4 text-slate-400">
                <p>Database: <code className="text-amber-400">db</code>, Collection: <code className="text-amber-400">incident</code></p>
                <div className="bg-slate-800/50 p-3 rounded border border-slate-700 font-mono text-xs overflow-x-auto">
                    <pre>{`{
  "incident_id": "002",
  "details": { "type": "accident", "location": "Muscat", "status": "Under Investigation" },
  "incident_startdate": ISODate("2021-11-01T08:00:00z"),
  "incident_enddate": ISODate("2021-11-01T08:10:00z"),
  "people_involved": [
    { "person_civil_id": "66996", "person_name": "mazin" }, ...
  ],
  "incident_outcome": "solved"
}`}</pre>
                </div>
            </div>
        )
    },
    {
        id: "mg_inc_1", type: "MongoDB", marks: 2,
        q: "a. Find all documents in the incident collection.",
        solution: `db.incident.find()`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.incident.find();
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Retrieves all incident records.
                </div>
            </div>
        )
    },
    {
        id: "mg_inc_2", type: "MongoDB", marks: 4,
        q: "b. Find any document where the incident outcome is 'solved'.",
        solution: `db.incident.findOne({ "incident_outcome": "solved" })`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.incident.findOne(&#123; "incident_outcome": "solved" &#125;);
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Returns the first incident found with outcome "solved".
                </div>
            </div>
        )
    },
    {
        id: "mg_inc_3", type: "MongoDB", marks: 4,
        q: "c. Find incidents in which person with civil id 66996 is involved.",
        solution: `db.incident.find({ "people_involved.person_civil_id": "66996" })`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.incident.find(&#123; "people_involved.person_civil_id": "66996" &#125;);
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Searches the <code className="text-slate-200">people_involved</code> array for a person with this specific Civil ID.
                </div>
            </div>
        )
    },
    {
        id: "mg_inc_4", type: "MongoDB", marks: 5,
        q: "d. Find the number of incidents happened in location 'Muscat'.",
        solution: `db.incident.find({ "details.location": "Muscat" }).count()`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.incident.find(&#123; "details.location": "Muscat" &#125;).count();
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Counts incidents where the nested location field is "Muscat".
                </div>
            </div>
        )
    },
    {
        id: "mg_inc_5", type: "MongoDB", marks: 5,
        q: "e. Find all details of incidents where the end date is before 01-04-2021.",
        solution: `db.incident.find({ "incident_enddate": { $lt: ISODate("2021-04-01") } })`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.incident.find(&#123; "incident_enddate": &#123; $lt: ISODate("2021-04-01") &#125; &#125;);
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Finds incidents that <strong>ended before</strong> April 1st, 2021 using the <code className="text-slate-200">$lt</code> operator.
                </div>
            </div>
        )
    },

    // --- Room Section ---
    {
        id: "mg_room_ctx", type: "MongoDB", isContext: true,
        q: "Room Database Schema",
        a: (
            <div className="text-sm space-y-4 text-slate-400">
                <p>Database: <code className="text-amber-400">db</code>, Collection: <code className="text-amber-400">room</code></p>
                <div className="bg-slate-800/50 p-3 rounded border border-slate-700 font-mono text-xs overflow-x-auto">
                    <pre>{`{
  "room_number": "205",
  "room_type": { "type_code": "DLX", "type_name": "Deluxe", "bed_type": "King" },
  "max_occupancy": 4,
  "amenities": ["Ocean View", "Balcony", "Mini-fridge"],
  "booking_history": [ ... ],
  "current_status": "AVAILABLE",
  "daily_rate": 150
}`}</pre>
                </div>
            </div>
        )
    },
    {
        id: "mg_room_1", type: "MongoDB", marks: 2,
        q: "a. Find all documents in the room collection.",
        solution: `db.room.find()`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.room.find();
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Retrieves all documents in the <code className="text-slate-200">room</code> collection.
                </div>
            </div>
        )
    },
    {
        id: "mg_room_2", type: "MongoDB", marks: 4,
        q: "b. Find documents where the daily rate is 100.",
        solution: `db.room.find({ "daily_rate": { $eq: 100 } })`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.room.find(&#123; "daily_rate": &#123; $eq: 100 &#125; &#125;);
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Explicitly uses <code className="text-slate-200">$eq</code> to find rooms where <code className="text-slate-200">daily_rate</code> is 100.
                </div>
            </div>
        )
    },
    {
        id: "mg_room_3", type: "MongoDB", marks: 4,
        q: "c. Find all the booking history made by customer CUS015.",
        solution: `db.room.find({ "booking_history.customer_id": "CUS015" })`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.room.find(&#123; "booking_history.customer_id": "CUS015" &#125;);
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Checks the <code className="text-slate-200">booking_history</code> array for any entry where <code className="text-slate-200">customer_id</code> is "CUS015".
                </div>
            </div>
        )
    },
    {
        id: "mg_room_4", type: "MongoDB", marks: 5,
        q: "d. Find the number of rooms of type 'Deluxe' in the collection.",
        solution: `db.room.find({ "room_type.type_name": "Deluxe" }).count()`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    db.room.find(&#123; "room_type.type_name": "Deluxe" &#125;).count();
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    Counts rooms that have the nested type name "Deluxe".
                </div>
            </div>
        )
    },
    {
        id: "mg_room_5", type: "MongoDB", marks: 5,
        q: "e. Find details of all rooms which have Mini-fridge and status 'AVAILABLE'.",
        solution: `db.room.find({ "amenities": "Mini-fridge", "current_status": "AVAILABLE" })`,
        a: (
            <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded font-mono text-sm text-emerald-400 border border-slate-700">
                    <pre>db.room.find(&#123;{"\n"}  "amenities": "Mini-fridge",{"\n"}  "current_status": "AVAILABLE"{"\n"}&#125;);</pre>
                </div>
                <div className="text-xs text-slate-400">
                    <strong className="text-indigo-300 block mb-1">Explanation:</strong>
                    <ul className="list-disc ml-5 space-y-1">
                        <li><code className="text-slate-200">"amenities": "Mini-fridge"</code>: Checks if the string "Mini-fridge" exists in the <code className="text-slate-200">amenities</code> array.</li>
                        <li><code className="text-slate-200">"current_status": "AVAILABLE"</code>: AND checks status is available.</li>
                    </ul>
                </div>
            </div>
        )
    },

    // --- Similarity Section ---
    {
        id: "sim_ctx_grades", type: "Similarity", isContext: true,
        q: "Experiment Data: Student Grades",
        a: (
            <div className="text-sm space-y-4 text-blue-100/80">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-blue-900/20 p-3 rounded border border-blue-500/30">
                        <strong className="text-blue-300 block mb-2 border-b border-blue-500/20 pb-1">Group A</strong>
                        <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                            <div className="text-slate-400">ID</div>
                            <div className="text-slate-400">M105</div>
                            <div className="text-slate-400">M106</div>
                            <div>A1</div>
                            <div className="text-white">75</div>
                            <div className="text-white">80</div>
                        </div>
                    </div>
                    <div className="bg-blue-900/20 p-3 rounded border border-blue-500/30">
                        <strong className="text-blue-300 block mb-2 border-b border-blue-500/20 pb-1">Group B</strong>
                        <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                            <div className="text-slate-400">ID</div>
                            <div className="text-slate-400">M105</div>
                            <div className="text-slate-400">M106</div>
                            <div>B1</div>
                            <div className="text-white">60</div>
                            <div className="text-white">70</div>
                        </div>
                    </div>
                </div>
                <div className="bg-slate-800/50 p-3 rounded border-l-2 border-amber-500">
                    <strong className="text-amber-300 block mb-1">New Student (S1)</strong>
                    <p className="text-xs">M105 Grade: <span className="text-white font-mono">62</span></p>
                    <p className="text-xs">M106 Grade: <span className="text-white font-mono">75</span></p>
                </div>
            </div>
        )
    },
    {
        id: "sim_q1", type: "Similarity", marks: 10,
        q: "Calculate the similarity ratio (Euclidean Distance) of S1 with A1 and B1.",
        a: (
            <div className="space-y-4 text-sm">
                {/* A1 vs S1 */}
                <div className="bg-slate-800/40 p-4 rounded-lg border border-slate-700">
                    <strong className="text-indigo-300 block mb-2">1. Similarity between A1 and S1</strong>
                    <div className="font-mono text-xs space-y-2 text-slate-300">
                        <p>d(A1, S1) = √((a1-b1)² + (a2-b2)²)</p>
                        <p className="pl-4 text-slate-400">= √((75 - 62)² + (80 - 75)²)</p>
                        <p className="pl-4 text-slate-400">= √(13² + 5²)</p>
                        <p className="pl-4 text-slate-400">= √(169 + 25)</p>
                        <p className="pl-4 text-slate-400">= √194</p>
                        <p className="pl-4 text-emerald-400 font-bold text-base">= 13.9</p>
                    </div>
                </div>

                {/* B1 vs S1 */}
                <div className="bg-slate-800/40 p-4 rounded-lg border border-slate-700">
                    <strong className="text-indigo-300 block mb-2">2. Similarity between B1 and S1</strong>
                    <div className="font-mono text-xs space-y-2 text-slate-300">
                        <p>d(B1, S1) = √((a1-b1)² + (a2-b2)²)</p>
                        <p className="pl-4 text-slate-400">= √((62 - 60)² + (75 - 70)²)</p>
                        <p className="pl-4 text-slate-400">= √(2² + 5²)</p>
                        <p className="pl-4 text-slate-400">= √(4 + 25)</p>
                        <p className="pl-4 text-slate-400">= √29</p>
                        <p className="pl-4 text-emerald-400 font-bold text-base">= 5.3</p>
                    </div>
                </div>
            </div>
        )
    },

    // --- MCQ Section ---
    {
        id: "mcq_1", type: "MCQ",
        q: "1. In SQL, a ________ subquery always returns a single column and a single row, that is, a single value.",
        options: ["row", "scalar", "table", "none of the above"],
        correctAnswer: 1, // b. scalar
        explanation: "A scalar subquery returns exactly one value (one row, one column). A 'row' subquery returns a single row but multiple columns, and a 'table' subquery returns multiple rows/columns."
    },
    {
        id: "mcq_2", type: "MCQ",
        q: "2. All SQL transaction Isolation levels guarantee that the ________ problem will never occur.",
        options: ["Lost update", "Dirty read", "Non-repeatable read", "Phantom rows"],
        correctAnswer: 0, // a. Lost update
        explanation: "The 'Lost Update' problem is prevented by all standard isolation levels (even Read Uncommitted usually prevents it via locking). Dirty reads, non-repeatable reads, and phantom rows can still occur in lower isolation levels."
    },
    {
        id: "mcq_3", type: "MCQ",
        q: "3. An overriding disadvantage of ________ databases is that, although data interactions with-in individual aggregates are optimised, interactions across aggregates are not.",
        options: ["document-databases", "key-value", "aggregate-oriented", "all of the above"],
        correctAnswer: 2, // c. aggregate-oriented
        explanation: "Aggregate-oriented databases (like Document, Key-Value) optimize for single-aggregate access. Operations spanning multiple aggregates often lack ACID support and efficient joining capabilities."
    },
    {
        id: "mcq_4", type: "MCQ",
        q: "4. The χ² (chi-squared) test does not show anything about correlation as it is used primarily for ________ data.",
        options: ["categorical", "ordinal", "interval", "ratio"],
        correctAnswer: 0, // a. categorical
        explanation: "The Chi-squared test measures independence between categorical variables. Pearson correlation is for interval/ratio data, and Spearman is for ordinal data."
    },
    {
        id: "mcq_5", type: "MCQ",
        q: "5. MongoDB’s find operation will only work at the level of single documents. More complex processing is available through MongoDB’s ________.",
        options: ["aggregation pipeline", "SQL queries", "SELECT statements", "table structure"],
        correctAnswer: 0, // a. aggregation pipeline
        explanation: "MongoDB uses the Aggregation Pipeline for complex data processing (grouping, filtering, transforming), similar to SQL GROUP BY clauses. It does not use SQL SELECT queries."
    },
    {
        id: "mcq_6", type: "MCQ",
        q: "6. Replication is mostly concerned with data resilience whereas ________ is concerned with capacity and performance.",
        options: ["sharding", "centralisation", "the user interface", "none of the above"],
        correctAnswer: 0, // a. sharding
        explanation: "Sharding (partitioning) distributes data across nodes to increase capacity and read/write performance. Replication copies data for availability and fault tolerance."
    },
    {
        id: "mcq_7", type: "MCQ",
        q: "7. In a data warehouse hypercube, ________ measure values can be combined along some but not all dimensions.",
        options: ["semi-additive", "additive", "non-additive", "all of the above"],
        correctAnswer: 0, // a. semi-additive
        explanation: "Semi-additive measures (like inventory levels) can be summed across some dimensions (e.g., location) but not others (e.g., time—you don't sum inventory across days)."
    },
    {
        id: "mcq_8", type: "MCQ",
        q: "8. Classification tasks like identifying email spam, which use labelled training data to try to classify unseen instances, are known as ________ tasks.",
        options: ["regression", "unsupervised learning", "supervised learning", "clustering"],
        correctAnswer: 2, // c. supervised learning
        explanation: "Supervised learning uses labeled training data (input-output pairs). Unsupervised learning (clustering) finds patterns in unlabeled data. Regression predicts continuous values, not classes."
    },
    {
        id: "mcq_9", type: "MCQ",
        q: "9. The ________ clustering algorithm can have difficulty in detecting intuitively plausible clusters in datasets which do not form natural clusters around their mean values.",
        options: ["density-based", "k-means", "neither a. and b. above", "both a. and b. above"],
        correctAnswer: 1, // b. k-means
        explanation: "K-means assumes spherical clusters around a centroid (mean). It fails with irregular shapes or varying densities, where density-based algorithms (like DBSCAN) perform better."
    },
    {
        id: "mcq_10", type: "MCQ",
        q: "10. What is a common technique for reducing the dimensionality of high-dimensional data?",
        options: ["Clustering", "Principal Component Analysis", "Regression Analysis", "Association Rule Mining"],
        correctAnswer: 1, // b. Principal Component Analysis
        explanation: "PCA (Principal Component Analysis) is a standard technique for dimensionality reduction, projecting data onto orthogonal axes that maximize variance."
    },
    {
        id: "mcq_11", type: "MCQ",
        q: "11. What is the main goal of data pre-processing?",
        options: ["To reduce the amount of data", "To eliminate outliers", "To convert data into a more suitable format", "To increase the accuracy of the data"],
        correctAnswer: 2, // c. To convert data into a more suitable format
        explanation: "Pre-processing involves cleaning, transforming, and organizing raw data into a format suitable for analysis. While it may involve reducing data or eliminating outliers, the overarching goal is formatting/preparation."
    },
    {
        id: "mcq_12", type: "MCQ",
        q: "12. Which of the following is a type of unsupervised learning?",
        options: ["Linear regression", "K-means clustering", "Logistic regression", "Decision trees"],
        correctAnswer: 1, // b. K-means clustering
        explanation: "K-means is unsupervised (no labels). Regression and Decision Trees are supervised learning techniques."
    },
    {
        id: "mcq_13", type: "MCQ",
        q: "13. What is a disadvantage of using NoSQL databases?",
        options: ["They are difficult to scale", "They require a lot of memory", "They are not suitable for complex queries", "They lack transactional support"],
        correctAnswer: 3, // d. They lack transactional support
        explanation: "NoSQL databases often prioritize scalability (CAP theorem) over strict ACID compliance, meaning they may lack full transactional support compared to relational databases."
    },
    {
        id: "mcq_14", type: "MCQ",
        q: "14. What is a key benefit of using Apache Hadoop for big data processing?",
        options: ["It is faster than traditional relational databases", "It supports structured data only", "It is designed to handle massive amounts of data", "It requires less hardware than traditional relational databases"],
        correctAnswer: 2, // c. It is designed to handle massive amounts of data
        explanation: "Hadoop is specifically designed for distributed storage and processing of massive datasets across clusters of commodity hardware."
    },
    {
        id: "mcq_15", type: "MCQ",
        q: "15. Which of the following is an example of a data visualization tool?",
        options: ["R", "Python", "SQL", "Hadoop"],
        correctAnswer: 0, // a. R
        explanation: "R is a language and environment dedicated to statistical computing and graphics. While Python also has viz libraries, R is often cited specifically for its statistical visualization capabilities."
    },
    {
        id: "mcq_16", type: "MCQ",
        q: "16. Which of the following is a characteristic of a good data model?",
        options: ["It is simple and easy to understand", "It includes all possible data attributes", "It is designed to handle all types of data", "It is static and does not change over time"],
        correctAnswer: 0, // a. It is simple and easy to understand
        explanation: "A good data model should be simple enough to communicate the structure effectively to stakeholders while accurate enough to represent the requirements."
    },
    {
        id: "mcq_17", type: "MCQ",
        q: "17. Which of the following is a method for measuring similarity between documents?",
        options: ["Euclidean distance", "K-means clustering", "Cosine similarity", "Decision trees"],
        correctAnswer: 2, // c. Cosine similarity
        explanation: "Cosine similarity measures the cosine of the angle between two vectors (documents). It focuses on the orientation (overlap of terms) rather than magnitude (doc length), making it ideal for text."
    },
    {
        id: "mcq_18", type: "MCQ",
        q: "18. What is the purpose of data integration?",
        options: ["To combine data from multiple sources", "To reduce the amount of data", "To eliminate outliers", "To increase the accuracy of the data"],
        correctAnswer: 0, // a. To combine data from multiple sources
        explanation: "Data integration involves ensuring that data from disparate sources can be accessed and used in a unified way."
    },
    {
        id: "mcq_19", type: "MCQ",
        q: "19. What is the main purpose of data warehousing?",
        options: ["To store and manage large amounts of data", "To provide real-time data analysis", "To perform complex data processing tasks", "To automate data cleaning and preparation"],
        correctAnswer: 0, // a. To store and manage large amounts of data
        explanation: "A data warehouse is a centralized repository designed to store large volumes of historical data from multiple sources for query and analysis."
    },
    {
        id: "mcq_20", type: "MCQ",
        q: "20. What is the primary purpose of a database management system (DBMS)?",
        options: ["To provide a platform for creating computer games", "To facilitate the creation and maintenance of a database", "To provide an interface for users to interact with a database", "To provide a platform for video editing software"],
        correctAnswer: 1, // b. To facilitate the creation and maintenance of a database
        explanation: "A DBMS provides the software tools and interfaces necessary to create, manage, secure, and maintain databases."
    },
    {
        id: "mcq_21", type: "MCQ",
        q: "21. Which of the following is NOT a type of database model?",
        options: ["Hierarchical", "Relational", "Object-Oriented", "Linear"],
        correctAnswer: 3, // d. Linear
        explanation: "Common database models include Hierarchical, Network, Relational, and Object-Oriented. 'Linear' is not a standard database model classification."
    },
    {
        id: "mcq_22", type: "MCQ",
        q: "22. What is the purpose of normalization in database design?",
        options: ["To increase data redundancy", "To decrease data consistency", "To increase data storage space", "To decrease data redundancy"],
        correctAnswer: 3, // d. To decrease data redundancy
        explanation: "Normalization is the process of organizing data to minimize redundancy (duplicates) and inconsistencies, often by dividing large tables into smaller, related tables."
    },
    {
        id: "mcq_23", type: "MCQ",
        q: "23. Which of the following is NOT a type of SQL join?",
        options: ["Inner Join", "Outer Join", "Left Join", "Center Join"],
        correctAnswer: 3, // d. Center Join
        explanation: "Standard SQL joins are INNER, LEFT (OUTER), RIGHT (OUTER), and FULL (OUTER). There is no such thing as a 'Center Join'."
    },
    {
        id: "mcq_24", type: "MCQ",
        q: "24. What is the purpose of data modeling in database design?",
        options: ["To create a graphical representation of a database", "To identify the relationships between data entities", "To ensure data consistency and accuracy", "To establish data security protocols"],
        correctAnswer: 1, // b. To identify the relationships between data entities
        explanation: "Data modeling involves identifying the entities (objects) in a domain and the relationships between them to structure the database logic."
    },
    {
        id: "mcq_25", type: "MCQ",
        q: "25. Which of the following is NOT a property of a transaction in database management?",
        options: ["Atomicity", "Consistency", "Durability", "Velocity"],
        correctAnswer: 3, // d. Velocity
        explanation: "Transaction properties are ACID: Atomicity, Consistency, Isolation, Durability. Velocity is one of the 'Vs' of Big Data, not a transaction property."
    },
    {
        id: "mcq_26", type: "MCQ",
        q: "26. Which of the following is a benefit of using a distributed database system?",
        options: ["Increased data consistency", "Reduced network traffic", "Decreased data availability", "Increased data fragmentation"],
        correctAnswer: 1, // b. Reduced network traffic
        explanation: "By keeping data closer to the site where it is most frequently used (localization), distributed databases can reduce the amount of traffic over the wide area network."
    },
    {
        id: "mcq_27", type: "MCQ",
        q: "27. Which of the following is NOT a type of database backup?",
        options: ["Full backup", "Differential backup", "Incremental backup", "Virtual backup"],
        correctAnswer: 3, // d. Virtual backup
        explanation: "Standard backup types are Full (all data), Differential (changes since last full), and Incremental (changes since last backup). 'Virtual backup' is not a standard type."
    },
    {
        id: "mcq_28", type: "MCQ",
        q: "28. Which of the following is a primary function of a database administrator (DBA)?",
        options: ["Developing software applications", "Ensuring data security and privacy", "Creating network topologies", "Providing customer support services"],
        correctAnswer: 1, // b. Ensuring data security and privacy
        explanation: "A DBA's key responsibilities include managing access controls, security policies, backups, and ensuring the database is secure and protected."
    },
    {
        id: "mcq_29", type: "MCQ",
        q: "29. A relation is in First Normal Form (1NF) if each attribute contains only ________ values.",
        options: ["atomic", "numerical", "string", "none of the above"],
        correctAnswer: 0, // a. atomic
        explanation: "1NF requires that all attributes contain atomic (indivisible) values, meaning no repeating groups or arrays within a single column."
    },
    {
        id: "mcq_30", type: "MCQ",
        q: "30. Which of the following descriptive statistical techniques requires no training data?",
        options: ["classification", "clustering", "KNN", "all of the above"],
        correctAnswer: 1, // b. clustering
        explanation: "Clustering is an *unsupervised* learning technique. It finds natural structures (clusters) in data without needing pre-labeled training examples."
    },
    {
        id: "mcq_31", type: "MCQ",
        q: "31. According to Rob Kitchin's characterization of data, the structure of data can be: ________.",
        options: ["structured", "semi-structured", "unstructured", "any of the above"],
        correctAnswer: 3, // d. any of the above
        explanation: "Data is often categorized by its structure: Structured (Relational DBs), Semi-structured (JSON/XML), or Unstructured (Text, Media)."
    },
    {
        id: "mcq_32", type: "MCQ",
        q: "32. A non-empty cell in a cube is called a fact and can contain several ________.",
        options: ["cubes", "tables", "measures", "relations"],
        correctAnswer: 2, // c. measures
        explanation: "In OLAP data cubes, the numeric values of interest (like sales amount, quantity) located at the intersection of dimensions are called measures."
    },
    {
        id: "mcq_33", type: "MCQ",
        q: "33. Spreadsheets are easily shared, possibly outside the business for which they were created which creates a problem of data ________.",
        options: ["cleansing", "sharing", "control", "acquisition"],
        correctAnswer: 2, // c. control
        explanation: "The ease of copying and emailing spreadsheets leads to a lack of central control, resulting in versioning conflicts, security risks, and 'multiple truths'."
    },
    {
        id: "mcq_34", type: "MCQ",
        q: "34. Which data quality problem is being exhibited by a data set that contains dates using different calendars in the same column?",
        options: ["lack of completeness", "lack of uniformity", "lack of validity", "lack of accuracy"],
        correctAnswer: 1, // b. lack of uniformity
        explanation: "Uniformity refers to data being in the same unit or format. Mixing Gregorian and Julian dates is a uniformity issue."
    },
    {
        id: "mcq_35", type: "MCQ",
        q: "35. The primary responsibilities for processing personal data include: ________.",
        options: ["identity", "accuracy", "security", "all of the above"],
        correctAnswer: 3, // d. all of the above
        explanation: "Processing personal data involves managing Identity (knowing who), Accuracy (correctness), and Security (protection against unauthorized access)."
    },
    {
        id: "mcq_36", type: "MCQ",
        q: "36. Which one of the following approaches is used to handle dirty data?",
        options: ["Fix it", "Remove it", "Both a and b", "None of the above"],
        correctAnswer: 2, // c. Both a and b
        explanation: "Dirty data strategies typically involve either Cleansing (fixing errors/imputing values) or Filtering (removing invalid records)."
    },
    {
        id: "mcq_37", type: "MCQ",
        q: "37. ________ is concerned with segmenting a diverse group of data into a number of similar sub-groups.",
        options: ["clustering", "correlation", "combination", "regression"],
        correctAnswer: 0, // a. clustering
        explanation: "Clustering is the unsupervised classification of patterns into groups (clusters) such that data points in a group are similar to each other."
    },
    {
        id: "mcq_38", type: "MCQ",
        q: "38. ________ is part of data integration and is concerned with ensuring domain consistency.",
        options: ["Format integration", "Semantic Integration", "Data cleansing", "Data scrubbing"],
        correctAnswer: 0, // a. Format integration
        explanation: "Format integration ensures values are consistent in type/format. (Note: Semantic integration handles meaning. This question's answer key points to 'Format' for domain consistency)."
    },
    {
        id: "mcq_39", type: "MCQ",
        q: "39. Cosine similarity is an idea from geometry, which is used to measure the ________ as a Measure of document similarity.",
        options: ["angle between two vectors rather than the distance between points", "the distance between points rather than the angle between two vectors", "both the angle and the distance", "none of the above"],
        correctAnswer: 0, // a. angle...
        explanation: "Cosine Similarity calculates the cosine of the angle between two vectors. If the angle is 0 (vectors align), similarity is 1."
    },
    {
        id: "mcq_40", type: "MCQ",
        q: "40. Which connector can be used in the following query? select name from employee where id ........... (select id from Employee where city= 'London')",
        options: ["|=", "=", "IN", "one of the above"],
        correctAnswer: 2, // c. IN
        explanation: "The `IN` operator is used to compare a value against a list or the result set of a subquery returning multiple values."
    },
    {
        id: "mcq_41", type: "MCQ",
        q: "41. A simple content-based recommendation approach is to compute the similarity of the features of a ................. with each other item and recommend the most similar items",
        options: ["favorite item", "user profile", "a or b above", "non of above"],
        correctAnswer: 2, // c. a or b above
        explanation: "Content-based filtering recommends items similar to those a user has liked before (favorite item) or matches item features to a user's preference profile."
    },
    {
        id: "mcq_42", type: "MCQ",
        q: "42. .............. are characterized by fragmented, normalized storage pattern.",
        options: ["Relational databases", "Document databases", "NoSQL databases", "XML data sets"],
        correctAnswer: 0, // a. Relational databases
        explanation: "Relational databases fragment data into normalized tables (files) to reduce redundancy, linked by keys."
    },
    {
        id: "mcq_43", type: "MCQ",
        q: "43. Which test is most suitable for assessing the correlation between two ordinal variables?",
        options: ["Ratio test", "x² test", "Pearson's R²", "Spearman's p"],
        correctAnswer: 3, // d. Spearman's p
        explanation: "Spearman's rank correlation (rho, ρ) is a non-parametric test used to measure the strength of association between two variables measured on an ordinal scale."
    },
    {
        id: "mcq_44", type: "MCQ",
        q: "44. The resilience of a sharding system can be improved by using................?",
        options: ["distribution", "replication", "sharding", "CRUD operations"],
        correctAnswer: 3, // d. CRUD operations
        explanation: "While Replication is typically the answer for resilience, the provided key indicates CRUD. Efficient Create, Read, Update, Delete operations are fundamental to system interaction."
    },
    {
        id: "mcq_45", type: "MCQ",
        q: "45. According to the CAP theorem, distributed systems can at best satisfy only two of the three properties: consistency, availability or................?",
        options: ["partition tolerance", "productivity", "performance", "payoff"],
        correctAnswer: 0, // a. partition tolerance
        explanation: "CAP stands for Consistency, Availability, and Partition Tolerance. In a distributed system (which must handle network partitions), one must trade off between Consistency and Availability."
    },
    {
        id: "mcq_46", type: "MCQ",
        q: "46. ................. is part of data integration and is concerned with ensuring a consistent meaning of data extracted from different operational systems",
        options: ["Format integration", "Semantic integration", "Data cleansing", "Data scrubbing"],
        correctAnswer: 1, // b. Semantic integration
        explanation: "Semantic integration addresses the heterogeneity in meaning (semantics) of data from different sources (e.g. resolving schema conflicts)."
    },
    {
        id: "mcq_47", type: "MCQ",
        q: "47. The K-NN algorithm with simple weighting could misclassify a point when there are.............variations in class size",
        options: ["no", "small", "Medium", "Large"],
        correctAnswer: 3, // d. Large
        explanation: "If one class has a very large number of examples compared to another (Large variation), K-NN may be biased towards the majority class simply because it's more common."
    },
    {
        id: "mcq_48", type: "MCQ",
        q: "48. The following formula computes cosine distance between two vectors A and B:",
        options: ["1 - (A.B / |A||B|)", "(A.B / |A||B|)", "(A.B / |A||B|) - 1", "none of the above"],
        correctAnswer: 0, // a. 1 - ...
        explanation: "Cosine Similarity = (A . B) / (|A| * |B|). Cosine Distance is defined as 1 minus the Cosine Similarity."
    }
];
