  import { useState, useEffect } from "react";

function App() {
  const [habits, setHabits] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("habits");
    if (saved) setHabits(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  function addHabit() {
    if (!input.trim()) return;
    setHabits([...habits, { id: Date.now(), name: input, dates: [] }]);
    setInput("");
  }

  function toggleToday(id) {
    const today = new Date().toISOString().slice(0, 10);
    setHabits(habits.map(h => {
      if (h.id !== id) return h;
      const done = h.dates.includes(today);
      return { ...h, dates: done ? h.dates.filter(d => d !== today) : [...h.dates, today] };
    })); 
  }

  function deleteHabit(id) {
    setHabits(habits.filter(h => h.id !== id));
  }

  function calculateStreak(dates) {
    let streak = 0;
    let d = new Date();
    while (dates.includes(d.toISOString().slice(0, 10))) {
      streak++;
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }

  const today = new Date().toISOString().slice(0, 10);

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>My Habit Tracker</h1><div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="New habit..."
          style={{ flex: 1, padding: 8 }}
        />
        <button onClick={addHabit}>Add</button>
      </div>
      {habits.map(h => (
        <div key={h.id} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, padding: 10, border: "1px solid#ccc", borderRadius: 8 }}>
          <input
            type="checkbox"
            checked={h.dates.includes(today)}
            onChange={() => toggleToday(h.id)}
          />
          <span style={{ flex: 1 }}>{h.name}</span>
          <span>🔥 {calculateStreak(h.dates)}</span>
          <button onClick={() => deleteHabit(h.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;