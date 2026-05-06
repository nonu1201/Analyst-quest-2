import React, { useReducer, useState } from "react";

/* ============================================================
 * THE ANALYST'S QUEST
 * A SQL learning RPG set inside Axis Shield Life Insurance.
 * Single-file React component. Default export. No props.
 * ============================================================ */

/* ---------- Sample tables (illustrative; queries are not executed) ---------- */
const TABLES = {
  policies: {
    description: "One row per issued policy",
    columns: [
      "policy_id",
      "customer_id",
      "agent_id",
      "policy_type",
      "sum_assured",
      "premium_amount",
      "issue_date",
    ],
    rows: [
      ["P001", "C001", "A001", "TermLife", 2500000, 24500, "2025-01-15"],
      ["P002", "C002", "A002", "Endowment", 1500000, 18200, "2025-02-08"],
      ["P003", "C001", "A001", "ULIP", 5000000, 65000, "2025-03-12"],
      ["P004", "C003", "A003", "TermLife", 1000000, 12000, "2024-11-20"],
      ["P005", "C004", "A002", "Pension", 3000000, 42000, "2025-04-01"],
      ["P006", "C002", null, "TermLife", 2000000, 22000, "2025-04-18"],
    ],
  },
  customers: {
    description: "Policyholders",
    columns: ["customer_id", "customer_name", "city", "date_of_birth"],
    rows: [
      ["C001", "Riya Sharma", "Mumbai", "1990-03-15"],
      ["C002", "Arjun Patel", "Pune", "1985-07-22"],
      ["C003", "Sneha Reddy", "Hyderabad", "1992-11-08"],
      ["C004", "Vikram Singh", "Delhi", "1978-01-30"],
    ],
  },
  agents: {
    description: "Sales agents",
    columns: ["agent_id", "agent_name", "region", "years_experience"],
    rows: [
      ["A001", "Maya Iyer", "West", 8],
      ["A002", "Rohit Verma", "West", 12],
      ["A003", "Anjali Gupta", "South", 5],
    ],
  },
  claims: {
    description: "Claims raised against policies",
    columns: [
      "claim_id",
      "policy_id",
      "customer_id",
      "claim_date",
      "claim_amount",
      "status",
      "claim_type",
    ],
    rows: [
      ["CL001", "P001", "C001", "2025-04-10", 75000, "PENDING", "Hospitalization"],
      ["CL002", "P002", "C002", "2025-04-15", 250000, "APPROVED", "Death"],
      ["CL003", "P003", "C001", "2025-04-22", 180000, "PENDING", "Critical Illness"],
      ["CL004", "P005", "C004", "2025-03-30", 50000, "REJECTED", "Hospitalization"],
      ["CL005", "P002", "C002", "2025-05-02", 320000, "PENDING", "Disability"],
    ],
  },
};

/* ---------- Validation helpers ---------- */
const norm = (sql) =>
  sql
    .replace(/--.*$/gm, "")
    .replace(/\s+/g, " ")
    .replace(/;/g, "")
    .toLowerCase()
    .trim();

const matches = (s, ...checks) =>
  checks.every((c) => (c instanceof RegExp ? c.test(s) : s.includes(c)));

/* ---------- Chapters ---------- */
const CHAPTERS = [
  {
    id: 1,
    title: "Day One at Axis Shield",
    concept: "SELECT and FROM",
    badge: "Records Keeper",
    badgeIcon: "📂",
    xp: 100,
    tables: ["policies"],
    story:
      'It is 8:47 AM. The Mumbai office of Axis Shield Life Insurance hums quietly. Senior Analyst Maya Iyer drops a steaming cup of chai on your desk. "Welcome aboard. Forget the orientation slides — let us get your hands dirty. The Head of Underwriting wants a snapshot of every active policy on file. Pull the entire policies table for me."',
    teaching:
      "SELECT chooses which columns you want to see. FROM names the table to read from. The wildcard * grabs every column at once — perfect for a first look at unfamiliar data.",
    challenge: "Return every column and every row from the policies table.",
    hint:
      "The wildcard symbol pulls all columns. Two keywords, one table name. Pattern: SELECT <something> FROM <something_else>;",
    solution: "SELECT * FROM policies;",
    success:
      'Maya scans the output. "Clean. Now you know every analyst\'s first move — when in doubt, look at the raw table."',
    validate: (sql) => matches(norm(sql), /\bselect\s+\*\s+from\s+policies\b/),
  },
  {
    id: 2,
    title: "The Suspicious Claims",
    concept: "WHERE and operators",
    badge: "Claims Investigator",
    badgeIcon: "🔍",
    xp: 125,
    tables: ["claims"],
    story:
      'Day three. The Claims team flags an anomaly — a spike in pending high-value claims. Maya leans over your shoulder. "Pull every PENDING claim above ₹1,00,000. We will triage from there."',
    teaching:
      "WHERE filters rows based on a condition. Use comparison operators (=, !=, <, >, <=, >=) and combine conditions with AND, OR, NOT. Strings go in single quotes; numbers do not.",
    challenge:
      "Find every claim that is currently PENDING and has a claim_amount greater than 100000. Return all columns from the claims table.",
    hint:
      "Two conditions joined by AND. status is a string — wrap 'PENDING' in single quotes. claim_amount is numeric — use the > operator with no quotes.",
    solution: "SELECT * FROM claims WHERE status = 'PENDING' AND claim_amount > 100000;",
    success:
      'Two suspicious claims surface. Maya: "Good. Forward those IDs to the fraud desk."',
    validate: (sql) =>
      matches(
        norm(sql),
        /\bselect\b/,
        /\bfrom\s+claims\b/,
        /\bwhere\b/,
        /status\s*=\s*'pending'/,
        /claim_amount\s*>\s*100000/,
        /\band\b/
      ),
  },
  {
    id: 3,
    title: "The Premium Audit",
    concept: "ORDER BY, LIMIT, DISTINCT",
    badge: "Premium Auditor",
    badgeIcon: "💰",
    xp: 150,
    tables: ["policies"],
    story:
      'The CFO needs a slide for tomorrow\'s board meeting. "Show me our top five distinct premium amounts — highest first. No duplicates clogging the chart."',
    teaching:
      "ORDER BY sorts the result set (ASC by default, DESC for descending). LIMIT caps how many rows return. SELECT DISTINCT removes duplicate rows so you only see unique values.",
    challenge:
      "Return the 5 highest distinct premium_amount values from the policies table, ordered from largest to smallest.",
    hint:
      "Three ingredients: DISTINCT goes right after SELECT. ORDER BY needs a column followed by DESC. LIMIT goes at the end with the row count 5.",
    solution:
      "SELECT DISTINCT premium_amount FROM policies ORDER BY premium_amount DESC LIMIT 5;",
    success:
      'The CFO smiles at the slide. "Crisp. That is exactly what the board wants."',
    validate: (sql) =>
      matches(
        norm(sql),
        /\bselect\s+distinct\s+premium_amount\b/,
        /\bfrom\s+policies\b/,
        /\border\s+by\s+premium_amount\s+desc\b/,
        /\blimit\s+5\b/
      ),
  },
  {
    id: 4,
    title: "The Quarterly Numbers",
    concept: "COUNT, SUM, AVG, MIN, MAX",
    badge: "Numbers Wizard",
    badgeIcon: "🧮",
    xp: 175,
    tables: ["policies"],
    story:
      'Q1 close. Maya circles five metrics on a sticky note. "How many policies, total premium, average premium, smallest, largest — all from the policies table. One query. Make me proud."',
    teaching:
      "Aggregate functions collapse many rows into a single summary value. COUNT counts rows, SUM totals a column, AVG averages it, MIN and MAX return the smallest and largest values respectively.",
    challenge:
      "From the policies table, return the policy count, total premium, average premium, minimum premium and maximum premium — all in a single SELECT.",
    hint:
      "All five functions wrap a column name (or * for COUNT). Place them side-by-side in the SELECT list separated by commas. No GROUP BY needed — you are summarising the whole table.",
    solution:
      "SELECT COUNT(*), SUM(premium_amount), AVG(premium_amount), MIN(premium_amount), MAX(premium_amount) FROM policies;",
    success:
      'Maya pins the printout to her cubicle. "Five numbers, one row. That is a board-ready summary."',
    validate: (sql) =>
      matches(
        norm(sql),
        /\bselect\b/,
        /\bcount\s*\(/,
        /\bsum\s*\(\s*premium_amount\s*\)/,
        /\bavg\s*\(\s*premium_amount\s*\)/,
        /\bmin\s*\(\s*premium_amount\s*\)/,
        /\bmax\s*\(\s*premium_amount\s*\)/,
        /\bfrom\s+policies\b/
      ),
  },
  {
    id: 5,
    title: "Agent Performance Review",
    concept: "GROUP BY and HAVING",
    badge: "Segment Strategist",
    badgeIcon: "🏆",
    xp: 200,
    tables: ["policies", "agents"],
    story:
      'Promotion season. HR wants to know which agents have closed more than 10 policies. Maya: "Group on agent. Filter the groups. Do not bring me everyone — just the high performers."',
    teaching:
      "GROUP BY collapses rows that share a value into one row per group, so aggregates work per group. WHERE filters individual rows BEFORE grouping; HAVING filters the groups themselves AFTER aggregation.",
    challenge:
      "From the policies table, list each agent_id and their policy count — but only show agents with more than 10 policies.",
    hint:
      "Group on agent_id, COUNT(*) the rows per group, then use HAVING (not WHERE) to keep only groups where COUNT(*) is greater than 10.",
    solution:
      "SELECT agent_id, COUNT(*) FROM policies GROUP BY agent_id HAVING COUNT(*) > 10;",
    success:
      'HR taps the report. "Two names jump out. Send them the promotion paperwork."',
    validate: (sql) =>
      matches(
        norm(sql),
        /\bselect\b/,
        /\bagent_id\b/,
        /\bcount\s*\(/,
        /\bfrom\s+policies\b/,
        /\bgroup\s+by\s+agent_id\b/,
        /\bhaving\s+count\s*\(\s*\*?\s*\)\s*>\s*10\b/
      ),
  },
  {
    id: 6,
    title: "Connecting the Dots",
    concept: "JOINs (INNER, LEFT, RIGHT)",
    badge: "Data Linker",
    badgeIcon: "🔗",
    xp: 225,
    tables: ["customers", "policies", "agents"],
    story:
      "The Customer Experience team wants a single view: each policy, the customer who owns it, and the agent who sold it — including policies whose agent has since left the company.",
    teaching:
      "JOIN combines rows from multiple tables on a matching column. INNER JOIN keeps only matched rows. LEFT JOIN keeps every row from the left table, filling NULLs where the right side has no match. RIGHT JOIN does the opposite.",
    challenge:
      "Return customer_name, policy_id and agent_name. Every policy must appear with its customer (use INNER JOIN), but a policy whose agent has left the company must still show up (use LEFT JOIN onto agents).",
    hint:
      "Alias the tables (customers c, policies p, agents a) for readability. INNER JOIN policies on c.customer_id = p.customer_id, then chain a LEFT JOIN agents on p.agent_id = a.agent_id.",
    solution:
      "SELECT c.customer_name, p.policy_id, a.agent_name\nFROM customers c\nINNER JOIN policies p ON c.customer_id = p.customer_id\nLEFT JOIN agents a ON p.agent_id = a.agent_id;",
    success:
      'The CX team gets their unified view — and one row shows a NULL agent_name. "Found it," Maya says. "That is the orphaned policy from when Karan resigned."',
    validate: (sql) =>
      matches(
        norm(sql),
        /\bselect\b/,
        /\bcustomer_name\b/,
        /\bpolicy_id\b/,
        /\bagent_name\b/,
        /\bfrom\s+customers\b/,
        /\binner\s+join\s+policies\b/,
        /\bleft\s+join\s+agents\b/,
        /\bon\b/,
        /\bcustomer_id\b/,
        /\bagent_id\b/
      ),
  },
  {
    id: 7,
    title: "The Fraud Pattern",
    concept: "Subqueries and CTEs",
    badge: "Fraud Analyst",
    badgeIcon: "🕵️",
    xp: 250,
    tables: ["claims"],
    story:
      'A whistleblower memo lands on Maya\'s desk. "There is a ring inflating claim amounts." She turns to you. "Find every claim above the average claim amount. Use a CTE — the audit team will need to read your query later."',
    teaching:
      "A subquery is a query inside another query, often inside WHERE or FROM. A CTE (Common Table Expression) is a named subquery defined with WITH that you can reference like a table — it makes complex queries readable and reusable.",
    challenge:
      "Define a CTE called avg_claim that computes AVG(claim_amount) AS avg_amt from the claims table. Then return every column from claims where claim_amount is greater than that average (use a subquery against the CTE).",
    hint:
      "Skeleton: WITH avg_claim AS (SELECT AVG(claim_amount) AS avg_amt FROM claims) — then SELECT * FROM claims WHERE claim_amount > (SELECT avg_amt FROM avg_claim);",
    solution:
      "WITH avg_claim AS (\n  SELECT AVG(claim_amount) AS avg_amt FROM claims\n)\nSELECT * FROM claims\nWHERE claim_amount > (SELECT avg_amt FROM avg_claim);",
    success:
      'Three claims sit above average — two of them flagged PENDING. Maya circles the IDs. "That is our pattern. Audit team, you are up."',
    validate: (sql) =>
      matches(
        norm(sql),
        /\bwith\s+avg_claim\s+as\s*\(/,
        /\bavg\s*\(\s*claim_amount\s*\)/,
        /\bfrom\s+claims\b/,
        /\bselect\b/,
        /\bwhere\s+claim_amount\s*>\s*\(\s*select\b/
      ),
  },
  {
    id: 8,
    title: "Trend Spotter",
    concept: "Window Functions",
    badge: "Trend Spotter",
    badgeIcon: "📈",
    xp: 300,
    tables: ["claims"],
    story:
      'Year-end deck. The CRO wants to see how each claim ranks against others, plus how each row compares to the one before and the one after. "Show me the trend — without GROUP BY collapsing the rows."',
    teaching:
      "Window functions calculate over a 'window' of rows but keep every row visible. ROW_NUMBER assigns a unique position, RANK leaves gaps for ties, LAG looks at the previous row's value, LEAD looks at the next. Each uses OVER (PARTITION BY ... ORDER BY ...).",
    challenge:
      "From the claims table, return claim_id, claim_date, claim_amount, plus four window columns: ROW_NUMBER ordered by claim_date; RANK partitioned by status and ordered by claim_amount DESC; LAG of claim_amount ordered by claim_date; LEAD of claim_amount ordered by claim_date.",
    hint:
      "Each window function uses OVER (...). PARTITION BY splits rows into groups for the function; ORDER BY inside OVER controls the sequence. Stack the four columns side-by-side in the SELECT — no GROUP BY required.",
    solution:
      "SELECT claim_id, claim_date, claim_amount,\n  ROW_NUMBER() OVER (ORDER BY claim_date) AS rn,\n  RANK() OVER (PARTITION BY status ORDER BY claim_amount DESC) AS status_rank,\n  LAG(claim_amount) OVER (ORDER BY claim_date) AS prev_amount,\n  LEAD(claim_amount) OVER (ORDER BY claim_date) AS next_amount\nFROM claims;",
    success:
      'The CRO leans back. "Now I can see the climb. Two months of escalation, then the spike."',
    validate: (sql) =>
      matches(
        norm(sql),
        /\brow_number\s*\(\s*\)\s*over\s*\(/,
        /\brank\s*\(\s*\)\s*over\s*\(/,
        /\blag\s*\(\s*claim_amount\s*\)\s*over\s*\(/,
        /\blead\s*\(\s*claim_amount\s*\)\s*over\s*\(/,
        /\bpartition\s+by\s+status\b/,
        /\bfrom\s+claims\b/
      ),
  },
  {
    id: 9,
    isCapstone: true,
    title: "The Senior BA Challenge",
    concept: "Capstone — every concept, one query",
    badge: "Senior Business Analyst",
    badgeIcon: "🎖️",
    xp: 500,
    tables: ["agents", "policies"],
    story:
      'The boardroom door clicks shut. The CEO of Axis Shield faces you across the polished table. "Maya recommended you for the Senior BA promotion. Prove it. I want one query: for every region, the rank of agents by total premium they have sold this year — counting only agents who closed more than 5 policies. Use a CTE so the audit committee can follow it."',
    teaching:
      "Stack everything you have learned. CTE → JOIN → WHERE → GROUP BY → HAVING → window function in the outer query. Read the requirement once, then build top-down: what the inner query computes, then how the outer ranks it.",
    challenge:
      "Build ONE query that:\n  • Defines a CTE (agent_sales) which LEFT JOINs agents with policies on agent_id\n  • Filters policies issued on or after 2025-01-01 (WHERE)\n  • Groups by agent (GROUP BY agent_id, agent_name, region)\n  • Aggregates: COUNT policies as policy_count, SUM premiums as total_premium\n  • Keeps only agents with COUNT(policy_id) > 5 (HAVING)\n  • In the outer SELECT, returns agent_name, region, total_premium, plus RANK() OVER (PARTITION BY region ORDER BY total_premium DESC) AS region_rank",
    hint:
      "Skeleton: WITH agent_sales AS ( SELECT a.agent_id, a.agent_name, a.region, COUNT(p.policy_id) AS policy_count, SUM(p.premium_amount) AS total_premium FROM agents a LEFT JOIN policies p ON a.agent_id = p.agent_id WHERE p.issue_date >= '2025-01-01' GROUP BY a.agent_id, a.agent_name, a.region HAVING COUNT(p.policy_id) > 5 ) SELECT agent_name, region, total_premium, RANK() OVER (PARTITION BY region ORDER BY total_premium DESC) AS region_rank FROM agent_sales ORDER BY region, region_rank;",
    solution:
      "WITH agent_sales AS (\n  SELECT a.agent_id, a.agent_name, a.region,\n    COUNT(p.policy_id) AS policy_count,\n    SUM(p.premium_amount) AS total_premium\n  FROM agents a\n  LEFT JOIN policies p ON a.agent_id = p.agent_id\n  WHERE p.issue_date >= '2025-01-01'\n  GROUP BY a.agent_id, a.agent_name, a.region\n  HAVING COUNT(p.policy_id) > 5\n)\nSELECT agent_name, region, total_premium,\n  RANK() OVER (PARTITION BY region ORDER BY total_premium DESC) AS region_rank\nFROM agent_sales\nORDER BY region, region_rank;",
    success:
      'The CEO closes the laptop. "Welcome to the senior bench. Maya — find them a corner office."',
    validate: (sql) =>
      matches(
        norm(sql),
        /\bwith\s+\w+\s+as\s*\(/,
        /\bleft\s+join\s+policies\b/,
        /\bwhere\b/,
        /\bgroup\s+by\b/,
        /\bhaving\b/,
        /\bcount\s*\(/,
        /\bsum\s*\(/,
        /\brank\s*\(\s*\)\s*over\s*\(\s*partition\s+by\b/
      ),
  },
];

const TOTAL_XP = CHAPTERS.reduce((acc, c) => acc + c.xp, 0);

/* ---------- Reducer ---------- */
const initialState = {
  screen: "title",
  chapterIndex: 0,
  xp: 0,
  badges: [],
  feedback: null,
  attempts: 0,
  hintShown: false,
  solutionShown: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "START":
      return { ...state, screen: "play" };
    case "SUBMIT": {
      const ch = CHAPTERS[state.chapterIndex];
      const ok = ch.validate(action.sql);
      if (ok) {
        const already = state.badges.find((b) => b.name === ch.badge);
        const badges = already
          ? state.badges
          : [...state.badges, { name: ch.badge, icon: ch.badgeIcon }];
        return {
          ...state,
          xp: state.xp + ch.xp,
          badges,
          feedback: { kind: "success", message: ch.success },
        };
      }
      return {
        ...state,
        attempts: state.attempts + 1,
        feedback: {
          kind: "error",
          message:
            "Not quite. Re-read the challenge and inspect each clause of your SQL — order, keywords, quoting. Try again, or open the Hint.",
        },
      };
    }
    case "HINT":
      return { ...state, hintShown: true };
    case "REVEAL_SOLUTION":
      return { ...state, solutionShown: true };
    case "NEXT": {
      const next = state.chapterIndex + 1;
      if (next >= CHAPTERS.length) {
        return { ...state, screen: "finale" };
      }
      return {
        ...state,
        chapterIndex: next,
        attempts: 0,
        hintShown: false,
        solutionShown: false,
        feedback: null,
      };
    }
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

/* ---------- Sub-components ---------- */
function TitleScreen({ onStart }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 flex items-center justify-center px-6">
      <div className="max-w-2xl text-center space-y-8">
        <div className="text-7xl">🛡️</div>
        <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
          The Analyst's Quest
        </h1>
        <p className="text-lg text-slate-300 leading-relaxed">
          You are a fresher Business Analyst at{" "}
          <span className="text-amber-300 font-semibold">Axis Shield Life Insurance</span>.
          Eight cases stand between you and the title of <em>Senior BA</em>. Every case
          will teach you one new piece of SQL — from your first SELECT to a capstone
          query that combines everything you have learned.
        </p>
        <div className="grid grid-cols-2 gap-3 text-sm text-slate-400 pt-2">
          <div className="border border-slate-800 rounded p-3">8 chapters · 1 capstone</div>
          <div className="border border-slate-800 rounded p-3">~{TOTAL_XP} XP on offer</div>
          <div className="border border-slate-800 rounded p-3">9 unlockable badges</div>
          <div className="border border-slate-800 rounded p-3">Insurance-domain queries</div>
        </div>
        <button
          onClick={onStart}
          className="mt-4 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg shadow-lg shadow-amber-500/20 transition"
        >
          Begin Day One →
        </button>
      </div>
    </div>
  );
}

function Hud({ chapter, index, xp, badges }) {
  const xpPct = Math.min(100, Math.round((xp / TOTAL_XP) * 100));
  return (
    <header className="sticky top-0 z-10 bg-slate-950/95 backdrop-blur border-b border-slate-800">
      <div className="max-w-5xl mx-auto px-6 py-3 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🛡️</span>
          <div>
            <div className="text-xs uppercase tracking-wider text-slate-500">
              Chapter {index + 1} / {CHAPTERS.length}
            </div>
            <div className="text-sm font-semibold text-slate-100">{chapter.title}</div>
          </div>
        </div>
        <div className="flex-1 md:max-w-sm md:mx-6">
          <div className="flex justify-between text-xs text-slate-400 mb-1">
            <span>XP</span>
            <span>
              {xp} / {TOTAL_XP}
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-yellow-300 transition-all duration-500"
              style={{ width: `${xpPct}%` }}
            />
          </div>
        </div>
        <div className="flex items-center gap-1 flex-wrap">
          {badges.length === 0 ? (
            <span className="text-xs text-slate-500 italic">No badges yet</span>
          ) : (
            badges.map((b) => (
              <span
                key={b.name}
                title={b.name}
                className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-xs flex items-center gap-1"
              >
                <span>{b.icon}</span>
                <span className="hidden sm:inline">{b.name}</span>
              </span>
            ))
          )}
        </div>
      </div>
    </header>
  );
}

function ChapterHeader({ ch }) {
  return (
    <div className="flex items-baseline justify-between gap-4 flex-wrap">
      <h2 className="text-3xl font-bold">
        {ch.isCapstone ? "🎖️ " : ""}
        {ch.title}
      </h2>
      <span className="text-sm text-amber-300 font-mono">{ch.concept}</span>
    </div>
  );
}

function StoryCard({ text }) {
  return (
    <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-5 flex gap-4">
      <div className="text-3xl flex-shrink-0">👩🏽‍💼</div>
      <p className="text-slate-200 leading-relaxed italic">{text}</p>
    </section>
  );
}

function ConceptCard({ text }) {
  return (
    <section className="rounded-lg border border-amber-900/40 bg-amber-950/20 p-5">
      <div className="text-xs uppercase tracking-wider text-amber-300 mb-2">
        Concept
      </div>
      <p className="text-slate-200 leading-relaxed">{text}</p>
    </section>
  );
}

function SchemaPanel({ tables }) {
  return (
    <section className="space-y-3">
      <div className="text-xs uppercase tracking-wider text-slate-500">
        Schema preview
      </div>
      <div className="space-y-3">
        {tables.map((name) => (
          <TablePreview key={name} name={name} table={TABLES[name]} />
        ))}
      </div>
    </section>
  );
}

function TablePreview({ name, table }) {
  return (
    <div className="border border-slate-800 rounded overflow-hidden">
      <div className="bg-slate-900 px-3 py-2 text-xs font-mono">
        <span className="text-amber-300 font-semibold">{name}</span>{" "}
        <span className="text-slate-500">— {table.description}</span>
      </div>
      <div className="overflow-x-auto">
        <table className="text-xs font-mono w-full">
          <thead className="bg-slate-900/50">
            <tr>
              {table.columns.map((c) => (
                <th
                  key={c}
                  className="px-3 py-2 text-left text-slate-400 border-b border-slate-800 font-normal"
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, i) => (
              <tr key={i} className="hover:bg-slate-900/40">
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className="px-3 py-1.5 border-b border-slate-900 text-slate-300"
                  >
                    {cell === null ? (
                      <span className="text-slate-600 italic">NULL</span>
                    ) : (
                      String(cell)
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ChallengeCard({ ch }) {
  return (
    <section className="rounded-lg border border-emerald-900/40 bg-emerald-950/20 p-5">
      <div className="text-xs uppercase tracking-wider text-emerald-300 mb-2">
        Challenge
      </div>
      <p className="text-slate-100 leading-relaxed whitespace-pre-line">
        {ch.challenge}
      </p>
    </section>
  );
}

function Editor({ sql, setSql, disabled }) {
  return (
    <section>
      <div className="text-xs uppercase tracking-wider text-slate-500 mb-2">
        Your SQL
      </div>
      <textarea
        value={sql}
        onChange={(e) => setSql(e.target.value)}
        disabled={disabled}
        spellCheck={false}
        rows={8}
        placeholder="-- Write your SQL here"
        className="w-full bg-slate-950 text-emerald-300 font-mono text-sm p-4 rounded border border-slate-800 focus:border-amber-400 focus:outline-none disabled:opacity-60 resize-y"
      />
    </section>
  );
}

function Controls({
  onSubmit,
  onHint,
  onReveal,
  onNext,
  isComplete,
  attempts,
  hintShown,
  solutionShown,
  isCapstone,
}) {
  if (isComplete) {
    return (
      <div className="flex justify-end">
        <button
          onClick={onNext}
          className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg transition"
        >
          {isCapstone ? "Receive Promotion →" : "Continue →"}
        </button>
      </div>
    );
  }
  const canReveal = attempts >= 1 || hintShown;
  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={onSubmit}
        className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold rounded transition"
      >
        Run Query
      </button>
      <button
        onClick={onHint}
        disabled={hintShown}
        className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-100 rounded border border-slate-700 transition disabled:opacity-50"
      >
        {hintShown ? "Hint Shown" : "Show Hint"}
      </button>
      {canReveal && (
        <button
          onClick={onReveal}
          disabled={solutionShown}
          className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded border border-slate-700 transition disabled:opacity-50"
        >
          {solutionShown ? "Solution Pasted" : "Reveal Solution"}
        </button>
      )}
    </div>
  );
}

function HintCard({ text }) {
  return (
    <div className="rounded-lg border border-sky-900/40 bg-sky-950/20 p-4">
      <div className="text-xs uppercase tracking-wider text-sky-300 mb-2">Hint</div>
      <p className="text-slate-200 leading-relaxed">{text}</p>
    </div>
  );
}

function SolutionCard({ text }) {
  return (
    <div className="rounded-lg border border-violet-900/40 bg-violet-950/20 p-4">
      <div className="text-xs uppercase tracking-wider text-violet-300 mb-2">
        Reference solution (now in your editor)
      </div>
      <pre className="text-emerald-300 font-mono text-sm whitespace-pre-wrap">
        {text}
      </pre>
    </div>
  );
}

function Feedback({ feedback, ch }) {
  if (feedback.kind === "success") {
    return (
      <div className="rounded-lg border border-emerald-700/60 bg-emerald-950/40 p-5">
        <div className="flex items-center gap-2 text-emerald-300 font-semibold mb-2">
          <span>✅</span>
          <span>Query accepted — +{ch.xp} XP</span>
          <span className="ml-2 px-2 py-0.5 rounded bg-emerald-900/60 text-xs">
            Badge unlocked: {ch.badgeIcon} {ch.badge}
          </span>
        </div>
        <p className="text-slate-200 leading-relaxed">{feedback.message}</p>
      </div>
    );
  }
  return (
    <div className="rounded-lg border border-rose-800/60 bg-rose-950/30 p-4">
      <div className="flex items-center gap-2 text-rose-300 font-semibold mb-1">
        <span>✗</span>
        <span>Validation failed</span>
      </div>
      <p className="text-slate-200">{feedback.message}</p>
    </div>
  );
}

function Finale({ xp, badges, onReset }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-amber-950/20 to-slate-950 text-slate-100 flex items-center justify-center px-6">
      <div className="max-w-2xl w-full text-center space-y-6">
        <div className="text-7xl">🎖️</div>
        <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
          Senior Business Analyst
        </h1>
        <p className="text-lg text-slate-300 leading-relaxed">
          The CEO shakes your hand. Maya gives you a single nod from across the
          room — the highest compliment she gives anyone. Your name plate is
          already on the door of the corner office.
        </p>
        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="border border-amber-700/40 rounded-lg p-4 bg-amber-950/20">
            <div className="text-xs uppercase tracking-wider text-amber-300">
              Total XP
            </div>
            <div className="text-3xl font-bold mt-1">{xp}</div>
          </div>
          <div className="border border-amber-700/40 rounded-lg p-4 bg-amber-950/20">
            <div className="text-xs uppercase tracking-wider text-amber-300">
              Badges
            </div>
            <div className="text-3xl font-bold mt-1">
              {badges.length} / {CHAPTERS.length}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {badges.map((b) => (
            <span
              key={b.name}
              className="px-3 py-2 rounded bg-slate-900 border border-slate-700 text-sm flex items-center gap-2"
            >
              <span>{b.icon}</span>
              <span>{b.name}</span>
            </span>
          ))}
        </div>
        <div className="pt-6">
          <button
            onClick={onReset}
            className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold rounded border border-slate-700 transition"
          >
            Play Again from Day One
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Root ---------- */
export default function AnalystQuest() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [sql, setSql] = useState("");

  if (state.screen === "title") {
    return <TitleScreen onStart={() => dispatch({ type: "START" })} />;
  }
  if (state.screen === "finale") {
    return (
      <Finale
        xp={state.xp}
        badges={state.badges}
        onReset={() => {
          setSql("");
          dispatch({ type: "RESET" });
        }}
      />
    );
  }

  const ch = CHAPTERS[state.chapterIndex];
  const isComplete = state.feedback?.kind === "success";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Hud
        chapter={ch}
        index={state.chapterIndex}
        xp={state.xp}
        badges={state.badges}
      />
      <main className="max-w-5xl mx-auto p-6 space-y-6 pb-24">
        <ChapterHeader ch={ch} />
        <StoryCard text={ch.story} />
        <ConceptCard text={ch.teaching} />
        <SchemaPanel tables={ch.tables} />
        <ChallengeCard ch={ch} />
        <Editor sql={sql} setSql={setSql} disabled={isComplete} />
        <Controls
          onSubmit={() => dispatch({ type: "SUBMIT", sql })}
          onHint={() => dispatch({ type: "HINT" })}
          onReveal={() => {
            setSql(ch.solution);
            dispatch({ type: "REVEAL_SOLUTION" });
          }}
          onNext={() => {
            setSql("");
            dispatch({ type: "NEXT" });
          }}
          isComplete={isComplete}
          attempts={state.attempts}
          hintShown={state.hintShown}
          solutionShown={state.solutionShown}
          isCapstone={ch.isCapstone}
        />
        {state.hintShown && !isComplete && <HintCard text={ch.hint} />}
        {state.solutionShown && !isComplete && <SolutionCard text={ch.solution} />}
        {state.feedback && <Feedback feedback={state.feedback} ch={ch} />}
      </main>
    </div>
  );
}
