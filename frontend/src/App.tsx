import { FormEvent, useEffect, useState } from "react";
import { Check, CirclePlus, Leaf, LoaderCircle, Sparkles } from "lucide-react";
import axios from "axios";

type Habit = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  created_at: string;
};

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:8000/api",
});

function App() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadHabits() {
    try {
      const response = await api.get<Habit[]>("/habits");
      setHabits(response.data);
      setError("");
    } catch {
      setError("The API is unavailable. Start Docker Compose and try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadHabits();
  }, []);

  async function addHabit(event: FormEvent) {
    event.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      const response = await api.post<Habit>("/habits", { title, description });
      setHabits((current) => [response.data, ...current]);
      setTitle("");
      setDescription("");
      setError("");
    } catch {
      setError("Unable to save this habit right now.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleHabit(id: number) {
    try {
      const response = await api.patch<Habit>(`/habits/${id}/complete`);
      setHabits((current) => current.map((habit) => (habit.id === id ? response.data : habit)));
    } catch {
      setError("Unable to update this habit right now.");
    }
  }

  const completed = habits.filter((habit) => habit.completed).length;
  const progress = habits.length ? Math.round((completed / habits.length) * 100) : 0;

  return (
    <main className="app-shell">
      <nav className="topbar">
        <div className="brand"><span className="brand-mark"><Leaf size={19} /></span> Habit-Port <span className="brand-ai">AI</span></div>
        <div className="nav-status"><span className="status-dot" /> Personal wellness space</div>
      </nav>

      <section className="hero">
        <div>
          <p className="eyebrow">Thursday, August 20, 2026</p>
          <h1>Small actions.<br /><em>Real momentum.</em></h1>
          <p className="hero-copy">Shape a day that supports the person you are becoming.</p>
        </div>
        <div className="hero-spark"><Sparkles size={27} /><span>AI guidance<br />coming next</span></div>
      </section>

      <section className="metrics" aria-label="Daily progress">
        <div><span className="metric-label">Today&apos;s progress</span><strong>{progress}%</strong><div className="progress-track"><span style={{ width: `${progress}%` }} /></div></div>
        <div><span className="metric-label">Completed</span><strong>{completed}<small> / {habits.length}</small></strong><span className="metric-note">habits checked in</span></div>
        <div><span className="metric-label">Focus streak</span><strong>0 <small>days</small></strong><span className="metric-note">Start your first streak</span></div>
      </section>

      <section className="content-grid">
        <div className="panel habits-panel">
          <div className="panel-heading"><div><p className="eyebrow">Your rhythm</p><h2>Today&apos;s habits</h2></div><span className="count-badge">{habits.length}</span></div>
          {error && <p className="error-message">{error}</p>}
          {loading ? <div className="loading"><LoaderCircle className="spin" size={22} /> Loading habits...</div> : habits.length === 0 ? <div className="empty-state">Your list is clear.<br /><span>Add one habit to begin.</span></div> : <div className="habit-list">{habits.map((habit) => <button className={`habit-row ${habit.completed ? "is-complete" : ""}`} key={habit.id} onClick={() => void toggleHabit(habit.id)}><span className="check-circle">{habit.completed && <Check size={16} />}</span><span className="habit-text"><strong>{habit.title}</strong>{habit.description && <small>{habit.description}</small>}</span><span className="habit-action">{habit.completed ? "Done" : "Check in"}</span></button>)}</div>}
        </div>

        <div className="panel add-panel"><p className="eyebrow">Make it tangible</p><h2>Add a habit</h2><p className="panel-copy">Keep it simple enough to repeat, meaningful enough to matter.</p><form onSubmit={addHabit}><label>Habit name<input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Morning walk" maxLength={120} /></label><label>Why it matters <span className="optional">optional</span><textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="A little context for future you" maxLength={500} /></label><button className="primary-button" disabled={saving}>{saving ? <LoaderCircle className="spin" size={17} /> : <CirclePlus size={17} />}{saving ? "Saving..." : "Add to today"}</button></form></div>
      </section>
      <footer>Habit-Port AI <span>•</span> General wellness and productivity support</footer>
    </main>
  );
}

export default App;
