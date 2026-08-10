import { useState, useEffect } from "react";

const WEEKS = [
  {
    id: "w1",
    label: "WEEK 1",
    dates: "Aug 11–17, 2025",
    tracks: [
      {
        id: "academics",
        label: "🎓 ACADEMICS",
        color: "#2563eb",
        bg: "#eff6ff",
        tasks: [
          { id: "a1", text: "Control Systems: Attend lectures, make handwritten notes", priority: "🔥" },
          { id: "a2", text: "ADSP: Follow lecture with S&S GATE lens — note key formulas", priority: "🔥" },
          { id: "a3", text: "ADEC: Attend + note analog/digital concepts", priority: "🟢" },
          { id: "a4", text: "DCT: Attend + note communication basics", priority: "🟢" },
          { id: "a5", text: "JAVA: Practice in class + lab", priority: "🟢" },
          { id: "a6", text: "MPI: Attend, don't stress over it this week", priority: "🟡" },
        ],
      },
      {
        id: "gate",
        label: "🏆 GATE",
        color: "#d97706",
        bg: "#fffbeb",
        tasks: [
          { id: "g1", text: "Engg Maths: Linear Algebra — Matrices, Rank, Eigenvalues (Day 1–3)", priority: "🔥" },
          { id: "g2", text: "Control Systems: Read Block Diagrams + Transfer Functions (Day 4–5)", priority: "🔥" },
          { id: "g3", text: "Solve 5 GATE PYQs on Linear Algebra (weekend)", priority: "🟢" },
          { id: "g4", text: "Make 1-page formula sheet: Linear Algebra", priority: "🟢" },
          { id: "g5", text: "Error log: Write down 2–3 mistakes from PYQs", priority: "🟡" },
        ],
      },
      {
        id: "dsa",
        label: "💻 DSA (Java)",
        color: "#16a34a",
        bg: "#f0fdf4",
        tasks: [
          { id: "d1", text: "Arrays: Solve 5 easy problems on LeetCode", priority: "🔥" },
          { id: "d2", text: "Strings: Solve 3 problems (reverse, palindrome, anagram)", priority: "🟢" },
          { id: "d3", text: "Weekend: Attempt 2 medium Array problems", priority: "🟢" },
          { id: "d4", text: "Track time taken per problem in notes", priority: "🟡" },
          { id: "d5", text: "Review Java syntax: ArrayList, HashMap, StringBuilder", priority: "🟡" },
        ],
      },
      {
        id: "python",
        label: "🤖 PYTHON / AI",
        color: "#7c3aed",
        bg: "#faf5ff",
        tasks: [
          { id: "p1", text: "Install Python 3.11+, setup venv, install VS Code", priority: "🔥" },
          { id: "p2", text: "Python basics: variables, data types, conditionals, loops", priority: "🔥" },
          { id: "p3", text: "Python: Functions, arguments, return values", priority: "🟢" },
          { id: "p4", text: "Git: Init repo, commit, push one script to GitHub", priority: "🟢" },
          { id: "p5", text: "Write a simple calculator script in Python", priority: "🟡" },
        ],
      },
      {
        id: "revision",
        label: "🔄 REVISION",
        color: "#0891b2",
        bg: "#ecfeff",
        tasks: [
          { id: "r1", text: "Sunday: Quick pass over all GATE formulas from this week", priority: "🟢" },
          { id: "r2", text: "Re-solve 2 DSA problems you found hard this week", priority: "🟡" },
        ],
      },
    ],
  },
  {
    id: "w2",
    label: "WEEK 2",
    dates: "Aug 18–24, 2025",
    tracks: [
      {
        id: "academics",
        label: "🎓 ACADEMICS",
        color: "#2563eb",
        bg: "#eff6ff",
        tasks: [
          { id: "a1", text: "Control Systems: Mason's Gain Formula + Signal Flow Graphs", priority: "🔥" },
          { id: "a2", text: "ADSP: DFT / FFT fundamentals — follow lecture", priority: "🔥" },
          { id: "a3", text: "ADEC: Op-Amp circuits — inverting, non-inverting", priority: "🟢" },
          { id: "a4", text: "Compile college notes from Week 1 into clean format", priority: "🟡" },
        ],
      },
      {
        id: "gate",
        label: "🏆 GATE",
        color: "#d97706",
        bg: "#fffbeb",
        tasks: [
          { id: "g1", text: "Engg Maths: Calculus — Limits, Derivatives, Maxima/Minima", priority: "🔥" },
          { id: "g2", text: "Control Systems: Time response — 1st and 2nd order systems", priority: "🔥" },
          { id: "g3", text: "Solve 5 GATE PYQs on Control Systems (time response)", priority: "🟢" },
          { id: "g4", text: "1-page formula sheet: Control Systems basics", priority: "🟢" },
          { id: "g5", text: "Update error log with new mistakes", priority: "🟡" },
        ],
      },
      {
        id: "dsa",
        label: "💻 DSA (Java)",
        color: "#16a34a",
        bg: "#f0fdf4",
        tasks: [
          { id: "d1", text: "Hashing: HashMap/HashSet patterns — concept study", priority: "🔥" },
          { id: "d2", text: "Hashing: Solve 5 easy problems (two-sum, frequency count)", priority: "🔥" },
          { id: "d3", text: "Strings: 3 more problems (sliding window intro)", priority: "🟢" },
          { id: "d4", text: "Weekend: Attempt 1 hashing medium problem", priority: "🟡" },
        ],
      },
      {
        id: "python",
        label: "🤖 PYTHON / AI",
        color: "#7c3aed",
        bg: "#faf5ff",
        tasks: [
          { id: "p1", text: "Python OOP: Classes, objects, methods, inheritance", priority: "🔥" },
          { id: "p2", text: "Python: Lists, tuples, dicts, sets — all operations", priority: "🔥" },
          { id: "p3", text: "Python: File handling — read/write text files", priority: "🟢" },
          { id: "p4", text: "Build: Student marks reader from a .txt file", priority: "🟡" },
        ],
      },
      {
        id: "revision",
        label: "🔄 REVISION",
        color: "#0891b2",
        bg: "#ecfeff",
        tasks: [
          { id: "r1", text: "Review Week 1 GATE formulas (spaced revision Day 7)", priority: "🔥" },
          { id: "r2", text: "Re-attempt 1 DSA problem from Week 1 from scratch", priority: "🟡" },
        ],
      },
    ],
  },
  {
    id: "w3",
    label: "WEEK 3",
    dates: "Aug 25–31, 2025",
    tracks: [
      {
        id: "academics",
        label: "🎓 ACADEMICS",
        color: "#2563eb",
        bg: "#eff6ff",
        tasks: [
          { id: "a1", text: "Control Systems: Stability — Routh-Hurwitz Criterion", priority: "🔥" },
          { id: "a2", text: "ADSP: Z-Transform basics", priority: "🔥" },
          { id: "a3", text: "ADEC: Oscillators, Filters", priority: "🟢" },
          { id: "a4", text: "MPI: Catch up if behind on any topics", priority: "🟡" },
        ],
      },
      {
        id: "gate",
        label: "🏆 GATE",
        color: "#d97706",
        bg: "#fffbeb",
        tasks: [
          { id: "g1", text: "Engg Maths: Differential Equations (ODE basics)", priority: "🔥" },
          { id: "g2", text: "Control Systems: Routh-Hurwitz + Root Locus intro", priority: "🔥" },
          { id: "g3", text: "Solve 8 GATE PYQs: Mix of Maths + Control Systems", priority: "🟢" },
          { id: "g4", text: "Weekend: Take a 30-min timed test (10 mixed questions)", priority: "🟢" },
          { id: "g5", text: "Error log: Classify mistakes (conceptual/calculation/careless)", priority: "🟡" },
        ],
      },
      {
        id: "dsa",
        label: "💻 DSA (Java)",
        color: "#16a34a",
        bg: "#f0fdf4",
        tasks: [
          { id: "d1", text: "Two Pointers: Pattern study + 5 problems", priority: "🔥" },
          { id: "d2", text: "Sliding Window: Concept + 3 easy problems", priority: "🟢" },
          { id: "d3", text: "Timed practice: 2 problems in 30 min (weekend)", priority: "🟢" },
          { id: "d4", text: "Review: Re-solve 2 weak problems from weeks 1–2", priority: "🟡" },
        ],
      },
      {
        id: "python",
        label: "🤖 PYTHON / AI",
        color: "#7c3aed",
        bg: "#faf5ff",
        tasks: [
          { id: "p1", text: "Python: Exception handling — try/except/finally", priority: "🔥" },
          { id: "p2", text: "Python: pip, requirements.txt, virtual environments", priority: "🔥" },
          { id: "p3", text: "APIs: Use `requests` library — call a free public API", priority: "🟢" },
          { id: "p4", text: "JSON: Parse and extract data from API response", priority: "🟢" },
          { id: "p5", text: "Push all week's code to GitHub", priority: "🟡" },
        ],
      },
      {
        id: "revision",
        label: "🔄 REVISION",
        color: "#0891b2",
        bg: "#ecfeff",
        tasks: [
          { id: "r1", text: "Week 1 GATE: Day-14 revision pass (spaced)", priority: "🟢" },
          { id: "r2", text: "Week 2 GATE: Day-7 revision pass", priority: "🟢" },
          { id: "r3", text: "DSA: Review your error patterns so far", priority: "🟡" },
        ],
      },
    ],
  },
  {
    id: "w4",
    label: "WEEK 4",
    dates: "Sep 1–7, 2025",
    tracks: [
      {
        id: "academics",
        label: "🎓 ACADEMICS",
        color: "#2563eb",
        bg: "#eff6ff",
        tasks: [
          { id: "a1", text: "Control Systems: Bode Plot + Frequency Domain", priority: "🔥" },
          { id: "a2", text: "ADSP: FIR/IIR Filters — concepts", priority: "🔥" },
          { id: "a3", text: "DCT: Modulation techniques (AM, FM basics)", priority: "🟢" },
          { id: "a4", text: "Month-end: Review all college notes, flag weak areas", priority: "🟢" },
        ],
      },
      {
        id: "gate",
        label: "🏆 GATE",
        color: "#d97706",
        bg: "#fffbeb",
        tasks: [
          { id: "g1", text: "Engg Maths: Probability basics — events, Bayes theorem", priority: "🔥" },
          { id: "g2", text: "Control Systems: Bode Plot + Nyquist intro", priority: "🔥" },
          { id: "g3", text: "PYQs: 10 questions — Control Systems full topic", priority: "🟢" },
          { id: "g4", text: "MONTHLY TEST: 20 questions (Maths + Control Systems)", priority: "🔥" },
          { id: "g5", text: "Score your test, log all mistakes, plan revision", priority: "🟢" },
        ],
      },
      {
        id: "dsa",
        label: "💻 DSA (Java)",
        color: "#16a34a",
        bg: "#f0fdf4",
        tasks: [
          { id: "d1", text: "Sorting: Merge Sort, Quick Sort — implement from scratch", priority: "🔥" },
          { id: "d2", text: "Binary Search: Pattern study + 5 problems", priority: "🔥" },
          { id: "d3", text: "LeetCode: 3 binary search problems", priority: "🟢" },
          { id: "d4", text: "Monthly DSA review: Count total problems solved, rate yourself", priority: "🟡" },
        ],
      },
      {
        id: "python",
        label: "🤖 PYTHON / AI",
        color: "#7c3aed",
        bg: "#faf5ff",
        tasks: [
          { id: "p1", text: "Python: Modules, imports, project structure", priority: "🔥" },
          { id: "p2", text: "Build: Weather CLI app using OpenWeatherMap API", priority: "🟢" },
          { id: "p3", text: "Git: Practice branching — main + dev branch workflow", priority: "🟢" },
          { id: "p4", text: "Month review: What Python can you do now vs Week 1?", priority: "🟡" },
        ],
      },
      {
        id: "revision",
        label: "🔄 MONTHLY REVIEW",
        color: "#0891b2",
        bg: "#ecfeff",
        tasks: [
          { id: "r1", text: "Rate yourself: GATE (0–5), DSA (0–5), Python (0–5)", priority: "🔥" },
          { id: "r2", text: "List your top 3 weak areas across all tracks", priority: "🔥" },
          { id: "r3", text: "Set 3 specific targets for Month 2", priority: "🟢" },
          { id: "r4", text: "Check GitHub: Is your code actually there?", priority: "🟢" },
        ],
      },
    ],
  },
];

const PRIORITY_COLORS = {
  "🔥": { bg: "#fef2f2", border: "#fca5a5", text: "#991b1b", label: "Critical" },
  "🟢": { bg: "#f0fdf4", border: "#86efac", text: "#166534", label: "High" },
  "🟡": { bg: "#fefce8", border: "#fde047", text: "#854d0e", label: "Medium" },
  "⚪": { bg: "#f9fafb", border: "#d1d5db", text: "#6b7280", label: "Optional" },
};

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function App() {
  const [checks, setChecks] = useState({});
  const [activeWeek, setActiveWeek] = useState("w1");
  const [filterPriority, setFilterPriority] = useState("ALL");
  const [view, setView] = useState("checklist"); // checklist | daily

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ece_checks");
      if (saved) setChecks(JSON.parse(saved));
    } catch {}
  }, []);

  const toggle = (id) => {
    setChecks((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try { localStorage.setItem("ece_checks", JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const week = WEEKS.find((w) => w.id === activeWeek);

  const allTasks = week.tracks.flatMap((t) => t.tasks);
  const completedCount = allTasks.filter((t) => checks[t.id]).length;
  const totalCount = allTasks.length;
  const pct = Math.round((completedCount / totalCount) * 100);

  const filteredTracks = week.tracks.map((track) => ({
    ...track,
    tasks: filterPriority === "ALL"
      ? track.tasks
      : track.tasks.filter((t) => t.priority === filterPriority),
  })).filter((t) => t.tasks.length > 0);

  const DAILY_SCHEDULE = [
    { day: "Monday", emoji: "📘", blocks: [{ label: "Block 1 (90 min)", content: "GATE — Engg Maths or Control Systems", priority: "🔥" }, { label: "Block 2 (60 min)", content: "DSA — Java problems (1–2 problems)", priority: "🟢" }, { label: "Optional", content: "Python 20 min — 1 concept only", priority: "🟡" }] },
    { day: "Tuesday", emoji: "📡", blocks: [{ label: "Block 1 (90 min)", content: "ADSP / Signals — college notes + GATE lens", priority: "🔥" }, { label: "Block 2 (60 min)", content: "Python — learning session", priority: "🟢" }, { label: "Optional", content: "DSA — 1 easy problem", priority: "🟡" }] },
    { day: "Wednesday", emoji: "🧮", blocks: [{ label: "Block 1 (90 min)", content: "GATE PYQs — current topic (minimum 5)", priority: "🔥" }, { label: "Block 2 (60 min)", content: "DSA — 2 focused problems", priority: "🟢" }, { label: "Optional", content: "Review error log", priority: "⚪" }] },
    { day: "Thursday", emoji: "⚡", blocks: [{ label: "Block 1 (90 min)", content: "ADEC / Control Systems — college + GATE combined", priority: "🔥" }, { label: "Block 2 (60 min)", content: "Python — coding session (build something)", priority: "🟢" }, { label: "Optional", content: "GitHub push", priority: "🟡" }] },
    { day: "Friday", emoji: "🔁", blocks: [{ label: "Block 1 (60 min)", content: "Light revision — formula sheet review", priority: "🟢" }, { label: "Block 2 (45 min)", content: "DSA — 1 timed problem (30 min limit)", priority: "🟢" }, { label: "Optional", content: "Plan the weekend", priority: "⚪" }] },
    { day: "Saturday", emoji: "🚀", blocks: [{ label: "9–11 AM (2 hrs)", content: "GATE deep study — theory + solved examples", priority: "🔥" }, { label: "11 AM–12 PM", content: "DSA — 2–3 problems, focused", priority: "🔥" }, { label: "1–3 PM (2 hrs)", content: "Python / Agentic AI — learning or project", priority: "🟢" }, { label: "3–4 PM", content: "GATE PYQs — minimum 5 questions", priority: "🟢" }] },
    { day: "Sunday", emoji: "🔄", blocks: [{ label: "9–11 AM (2 hrs)", content: "Weekly revision — all 4 tracks, quick pass", priority: "🔥" }, { label: "11 AM–1 PM", content: "AI coding / project work", priority: "🟢" }, { label: "2–4 PM", content: "GATE mock or DSA timed set", priority: "🟢" }, { label: "4 PM+", content: "Completely free — rest, personal time", priority: "⚪" }] },
  ];

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif", background: "#f1f5f9", minHeight: "100vh", padding: "0 0 40px 0" }}>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)", color: "white", padding: "24px 20px 20px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <span style={{ fontSize: 22 }}>🎓</span>
            <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: 2, color: "#94a3b8", textTransform: "uppercase" }}>ECE Master Plan</span>
          </div>
          <h1 style={{ margin: "0 0 4px", fontSize: 26, fontWeight: 800, letterSpacing: -0.5 }}>GATE 2027 · DSA · Agentic AI</h1>
          <p style={{ margin: 0, color: "#94a3b8", fontSize: 13 }}>3rd Year Sem 5 · Aug 2025 → Feb 2027</p>
        </div>
      </div>

      {/* Legend bar */}
      <div style={{ background: "#1e293b", borderBottom: "1px solid #334155", padding: "8px 20px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", gap: 16, flexWrap: "wrap" }}>
          {Object.entries(PRIORITY_COLORS).map(([emoji, c]) => (
            <span key={emoji} style={{ fontSize: 12, color: c.text, background: c.bg, border: `1px solid ${c.border}`, borderRadius: 4, padding: "2px 8px", fontWeight: 600 }}>
              {emoji} {c.label}
            </span>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 16px" }}>

        {/* View Toggle */}
        <div style={{ display: "flex", gap: 8, marginTop: 20, marginBottom: 16 }}>
          {[["checklist", "📋 Weekly Checklist"], ["daily", "📅 Daily Schedule"]].map(([v, label]) => (
            <button key={v} onClick={() => setView(v)} style={{ padding: "8px 18px", borderRadius: 8, border: "none", fontWeight: 700, fontSize: 13, cursor: "pointer", background: view === v ? "#2563eb" : "white", color: view === v ? "white" : "#64748b", boxShadow: view === v ? "0 2px 8px #2563eb44" : "0 1px 3px #0001", transition: "all 0.15s" }}>
              {label}
            </button>
          ))}
        </div>

        {view === "checklist" && (
          <>
            {/* Week Tabs */}
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
              {WEEKS.map((w) => {
                const wTasks = w.tracks.flatMap((t) => t.tasks);
                const wDone = wTasks.filter((t) => checks[t.id]).length;
                const isActive = activeWeek === w.id;
                return (
                  <button key={w.id} onClick={() => setActiveWeek(w.id)} style={{ padding: "8px 14px", borderRadius: 8, border: isActive ? "2px solid #2563eb" : "2px solid #e2e8f0", background: isActive ? "#eff6ff" : "white", color: isActive ? "#2563eb" : "#64748b", fontWeight: 700, fontSize: 13, cursor: "pointer", transition: "all 0.15s" }}>
                    {w.label}
                    <span style={{ marginLeft: 6, fontSize: 11, color: wDone === wTasks.length ? "#16a34a" : "#94a3b8" }}>
                      {wDone}/{wTasks.length}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Week Header + Progress */}
            <div style={{ background: "white", borderRadius: 12, padding: "16px 20px", marginBottom: 14, boxShadow: "0 1px 4px #0001", border: "1px solid #e2e8f0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                <div>
                  <span style={{ fontWeight: 800, fontSize: 18, color: "#1e293b" }}>{week.label}</span>
                  <span style={{ marginLeft: 10, color: "#64748b", fontSize: 13 }}>{week.dates}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: 13, color: "#64748b" }}>{completedCount}/{totalCount} tasks</span>
                  <span style={{ fontWeight: 800, fontSize: 20, color: pct === 100 ? "#16a34a" : "#2563eb" }}>{pct}%</span>
                </div>
              </div>
              {/* Progress bar */}
              <div style={{ marginTop: 12, background: "#e2e8f0", borderRadius: 99, height: 8, overflow: "hidden" }}>
                <div style={{ width: `${pct}%`, height: "100%", background: pct === 100 ? "#16a34a" : "linear-gradient(90deg, #2563eb, #7c3aed)", borderRadius: 99, transition: "width 0.4s ease" }} />
              </div>
            </div>

            {/* Priority Filter */}
            <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
              <span style={{ fontSize: 12, color: "#64748b", alignSelf: "center", marginRight: 4 }}>Filter:</span>
              {["ALL", "🔥", "🟢", "🟡", "⚪"].map((p) => (
                <button key={p} onClick={() => setFilterPriority(p)} style={{ padding: "4px 12px", borderRadius: 6, border: filterPriority === p ? "2px solid #2563eb" : "2px solid #e2e8f0", background: filterPriority === p ? "#eff6ff" : "white", color: filterPriority === p ? "#2563eb" : "#64748b", fontWeight: 600, fontSize: 12, cursor: "pointer" }}>
                  {p === "ALL" ? "All" : `${p} ${PRIORITY_COLORS[p]?.label}`}
                </button>
              ))}
            </div>

            {/* Track Tables */}
            {filteredTracks.map((track) => {
              const trackDone = track.tasks.filter((t) => checks[t.id]).length;
              return (
                <div key={track.id} style={{ background: "white", borderRadius: 12, marginBottom: 14, overflow: "hidden", boxShadow: "0 1px 4px #0001", border: "1px solid #e2e8f0" }}>
                  {/* Track Header */}
                  <div style={{ background: track.bg, borderBottom: `2px solid ${track.color}20`, padding: "10px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: 800, fontSize: 14, color: track.color }}>{track.label}</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: trackDone === track.tasks.length && track.tasks.length > 0 ? "#16a34a" : track.color, background: "white", borderRadius: 6, padding: "2px 10px", border: `1px solid ${track.color}30` }}>
                      {trackDone}/{track.tasks.length} {trackDone === track.tasks.length && track.tasks.length > 0 ? "✅" : ""}
                    </span>
                  </div>

                  {/* Table */}
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ background: "#f8fafc" }}>
                        <th style={{ width: 44, padding: "8px 12px", textAlign: "center", fontSize: 11, color: "#94a3b8", fontWeight: 600, borderBottom: "1px solid #e2e8f0" }}>✓</th>
                        <th style={{ padding: "8px 12px", textAlign: "left", fontSize: 11, color: "#94a3b8", fontWeight: 600, borderBottom: "1px solid #e2e8f0" }}>TASK</th>
                        <th style={{ width: 90, padding: "8px 12px", textAlign: "center", fontSize: 11, color: "#94a3b8", fontWeight: 600, borderBottom: "1px solid #e2e8f0" }}>PRIORITY</th>
                        <th style={{ width: 80, padding: "8px 12px", textAlign: "center", fontSize: 11, color: "#94a3b8", fontWeight: 600, borderBottom: "1px solid #e2e8f0" }}>STATUS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {track.tasks.map((task, i) => {
                        const done = !!checks[task.id];
                        const pc = PRIORITY_COLORS[task.priority];
                        return (
                          <tr key={task.id} onClick={() => toggle(task.id)} style={{ cursor: "pointer", background: done ? "#f0fdf4" : i % 2 === 0 ? "white" : "#fafafa", transition: "background 0.15s", borderBottom: "1px solid #e2e8f0" }}
                            onMouseEnter={(e) => { if (!done) e.currentTarget.style.background = "#f1f5f9"; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = done ? "#f0fdf4" : i % 2 === 0 ? "white" : "#fafafa"; }}>
                            <td style={{ textAlign: "center", padding: "10px 12px" }}>
                              <div style={{ width: 20, height: 20, borderRadius: 5, border: done ? "none" : "2px solid #cbd5e1", background: done ? "#16a34a" : "white", display: "inline-flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s" }}>
                                {done && <span style={{ color: "white", fontSize: 13, fontWeight: 900 }}>✓</span>}
                              </div>
                            </td>
                            <td style={{ padding: "10px 12px", fontSize: 13, color: done ? "#6b7280" : "#1e293b", textDecoration: done ? "line-through" : "none", fontWeight: done ? 400 : 500 }}>
                              {task.text}
                            </td>
                            <td style={{ textAlign: "center", padding: "10px 12px" }}>
                              <span style={{ fontSize: 11, fontWeight: 700, color: pc.text, background: pc.bg, border: `1px solid ${pc.border}`, borderRadius: 5, padding: "2px 8px" }}>
                                {task.priority} {pc.label}
                              </span>
                            </td>
                            <td style={{ textAlign: "center", padding: "10px 12px" }}>
                              <span style={{ fontSize: 12, fontWeight: 600, color: done ? "#16a34a" : "#94a3b8" }}>
                                {done ? "Done" : "Pending"}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              );
            })}
          </>
        )}

        {view === "daily" && (
          <>
            <div style={{ background: "white", borderRadius: 12, marginBottom: 14, overflow: "hidden", boxShadow: "0 1px 4px #0001", border: "1px solid #e2e8f0" }}>
              <div style={{ background: "#1e293b", padding: "12px 20px" }}>
                <span style={{ fontWeight: 800, fontSize: 14, color: "white" }}>📅 WEEKDAY STUDY SCHEDULE</span>
                <span style={{ marginLeft: 10, fontSize: 12, color: "#94a3b8" }}>College: 9 AM–5 PM · Study: Evening blocks</span>
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#f8fafc" }}>
                    <th style={{ width: 90, padding: "10px 16px", textAlign: "left", fontSize: 11, color: "#94a3b8", fontWeight: 700, borderBottom: "1px solid #e2e8f0" }}>DAY</th>
                    <th style={{ padding: "10px 16px", textAlign: "left", fontSize: 11, color: "#94a3b8", fontWeight: 700, borderBottom: "1px solid #e2e8f0" }}>BLOCK</th>
                    <th style={{ padding: "10px 16px", textAlign: "left", fontSize: 11, color: "#94a3b8", fontWeight: 700, borderBottom: "1px solid #e2e8f0" }}>TASK</th>
                    <th style={{ width: 90, padding: "10px 16px", textAlign: "center", fontSize: 11, color: "#94a3b8", fontWeight: 700, borderBottom: "1px solid #e2e8f0" }}>PRIORITY</th>
                  </tr>
                </thead>
                <tbody>
                  {DAILY_SCHEDULE.flatMap((day, di) =>
                    day.blocks.map((block, bi) => {
                      const pc = PRIORITY_COLORS[block.priority];
                      const isWeekend = day.day === "Saturday" || day.day === "Sunday";
                      return (
                        <tr key={`${di}-${bi}`} style={{ background: bi === 0 ? (isWeekend ? "#fffbeb" : "white") : "#fafafa", borderBottom: "1px solid #e2e8f0" }}>
                          {bi === 0 && (
                            <td rowSpan={day.blocks.length} style={{ padding: "12px 16px", fontWeight: 800, fontSize: 13, color: isWeekend ? "#d97706" : "#1e293b", verticalAlign: "top", borderRight: "1px solid #e2e8f0", background: isWeekend ? "#fffbeb" : "#f8fafc" }}>
                              <div style={{ fontSize: 18 }}>{day.emoji}</div>
                              <div>{day.day}</div>
                              {isWeekend && <div style={{ fontSize: 10, color: "#d97706", fontWeight: 600, marginTop: 2 }}>DEEP WORK</div>}
                            </td>
                          )}
                          <td style={{ padding: "10px 16px", fontSize: 12, color: "#64748b", fontWeight: 600, whiteSpace: "nowrap", borderRight: "1px solid #e2e8f0" }}>{block.label}</td>
                          <td style={{ padding: "10px 16px", fontSize: 13, color: "#1e293b" }}>{block.content}</td>
                          <td style={{ textAlign: "center", padding: "10px 16px" }}>
                            <span style={{ fontSize: 11, fontWeight: 700, color: pc.text, background: pc.bg, border: `1px solid ${pc.border}`, borderRadius: 5, padding: "2px 8px" }}>
                              {block.priority}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Time allocation summary */}
            <div style={{ background: "white", borderRadius: 12, padding: 20, boxShadow: "0 1px 4px #0001", border: "1px solid #e2e8f0" }}>
              <div style={{ fontWeight: 800, fontSize: 14, color: "#1e293b", marginBottom: 14 }}>⚖️ WEEKLY TIME ALLOCATION — SEM 5</div>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#f8fafc" }}>
                    {["Track", "Weekday", "Weekend", "Weekly Total", "% of Plan"].map((h) => (
                      <th key={h} style={{ padding: "8px 12px", textAlign: "left", fontSize: 11, color: "#94a3b8", fontWeight: 700, borderBottom: "1px solid #e2e8f0" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { track: "🏆 GATE + Academics", weekday: "90 min × 5", weekend: "4 hrs", total: "~11.5 hrs", pct: "52%", color: "#d97706" },
                    { track: "💻 DSA (Java)", weekday: "60 min × 4", weekend: "2 hrs", total: "~6 hrs", pct: "27%", color: "#16a34a" },
                    { track: "🤖 Python / AI", weekday: "60 min × 2", weekend: "2 hrs", total: "~4 hrs", pct: "18%", color: "#7c3aed" },
                    { track: "🔄 Revision", weekday: "—", weekend: "1 hr", total: "~1 hr", pct: "5%", color: "#0891b2" },
                  ].map((row, i) => (
                    <tr key={i} style={{ borderBottom: "1px solid #e2e8f0", background: i % 2 === 0 ? "white" : "#fafafa" }}>
                      <td style={{ padding: "10px 12px", fontWeight: 700, fontSize: 13, color: row.color }}>{row.track}</td>
                      <td style={{ padding: "10px 12px", fontSize: 13, color: "#475569" }}>{row.weekday}</td>
                      <td style={{ padding: "10px 12px", fontSize: 13, color: "#475569" }}>{row.weekend}</td>
                      <td style={{ padding: "10px 12px", fontSize: 13, fontWeight: 700, color: "#1e293b" }}>{row.total}</td>
                      <td style={{ padding: "10px 12px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ flex: 1, background: "#e2e8f0", borderRadius: 99, height: 6, overflow: "hidden" }}>
                            <div style={{ width: row.pct, height: "100%", background: row.color, borderRadius: 99 }} />
                          </div>
                          <span style={{ fontSize: 12, fontWeight: 700, color: row.color, minWidth: 32 }}>{row.pct}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ marginTop: 14, padding: "10px 14px", background: "#f1f5f9", borderRadius: 8, fontSize: 12, color: "#64748b" }}>
                <strong style={{ color: "#1e293b" }}>If energy is low:</strong> Do only 🔥 Critical tasks. 45 min total is a valid day. Never skip 2 days in a row.
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
