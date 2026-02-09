import { useMemo, useState } from "react";

const STORAGE_KEY = "vita-dashboard";

const defaultState = {
  user: {
    name: "Jordan Lee",
    level: 12,
    xp: 1240,
    xpGoal: 1600,
    streak: 18,
    weeklyProgress: 28,
    weeklyGoal: 35,
    longevityScore: 78,
  },
  categories: [
    { name: "Sleep", score: 82, trend: "+4" },
    { name: "Movement", score: 74, trend: "+2" },
    { name: "Nutrition", score: 69, trend: "+1" },
    { name: "Stress", score: 58, trend: "+6" },
    { name: "Social", score: 71, trend: "+3" },
    { name: "Preventive", score: 63, trend: "+2" },
  ],
  tasks: [
    {
      id: "t1",
      title: "Hydration check-in",
      detail: "Drink 500ml water before noon",
      category: "Universal",
      xp: 20,
      completed: true,
    },
    {
      id: "t2",
      title: "10-min mobility",
      detail: "Gentle stretch + breath work",
      category: "Movement",
      xp: 30,
      completed: false,
    },
    {
      id: "t3",
      title: "Green plate",
      detail: "Add leafy greens to one meal",
      category: "Nutrition",
      xp: 25,
      completed: false,
    },
    {
      id: "t4",
      title: "Stress reset",
      detail: "3 minutes of box breathing",
      category: "Stress",
      xp: 30,
      completed: false,
    },
  ],
  friends: [
    { name: "Alicia", streak: 20, status: "Streak battle" },
    { name: "Mina", streak: 14, status: "20-task squad" },
    { name: "Sam", streak: 9, status: "Score climb" },
  ],
  achievements: [
    { title: "7-day streak", detail: "Completed daily tasks for a full week" },
    { title: "Hydration hero", detail: "Logged 15 hydration tasks" },
    { title: "Movement momentum", detail: "Hit 5 movement tasks in 7 days" },
  ],
};

const loadState = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (error) {
      localStorage.removeItem(STORAGE_KEY);
    }
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultState));
  return defaultState;
};

const saveState = (next) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
};

const percentage = (value, total) => Math.min(100, Math.round((value / total) * 100));

export default function App() {
  const [state, setState] = useState(loadState);

  const completedTasks = useMemo(
    () => state.tasks.filter((task) => task.completed).length,
    [state.tasks]
  );

  const taskCompletion = useMemo(
    () => percentage(completedTasks, state.tasks.length || 1),
    [completedTasks, state.tasks.length]
  );

  const weeklyCompletion = useMemo(
    () => percentage(state.user.weeklyProgress, state.user.weeklyGoal),
    [state.user.weeklyProgress, state.user.weeklyGoal]
  );

  const xpCompletion = useMemo(
    () => percentage(state.user.xp, state.user.xpGoal),
    [state.user.xp, state.user.xpGoal]
  );

  const handleToggleTask = (id) => {
    const nextTasks = state.tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    const gainedXp = nextTasks.reduce((total, task) => total + (task.completed ? task.xp : 0), 0);
    const nextState = {
      ...state,
      tasks: nextTasks,
      user: {
        ...state.user,
        xp: 1000 + gainedXp,
      },
    };
    setState(nextState);
    saveState(nextState);
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <span className="logo-dot" />
          <div>
            <h1>Vita</h1>
            <p>Longevity OS</p>
          </div>
        </div>
        <nav className="nav">
          <button className="nav-item active">Today</button>
          <button className="nav-item">Insights</button>
          <button className="nav-item">Challenges</button>
          <button className="nav-item">Friends</button>
          <button className="nav-item">Programs</button>
        </nav>
        <div className="promo">
          <h3>Upgrade to Vita+ 🚀</h3>
          <p>Unlock adaptive plans, programs, and long-term projections.</p>
          <button className="primary">Start free trial</button>
        </div>
      </aside>

      <main>
        <header className="topbar">
          <div>
            <p className="eyebrow">Welcome back</p>
            <h2>{state.user.name}</h2>
            <p className="subtle">Let’s close today’s longevity loop.</p>
          </div>
          <div className="top-actions">
            <button className="ghost">Sync wearable</button>
            <button className="primary">Start focus mode</button>
          </div>
        </header>

        <section className="grid two">
          <div className="card hero">
            <div className="hero-header">
              <div>
                <p className="eyebrow">Longevity score</p>
                <h3>{state.user.longevityScore}</h3>
              </div>
              <div className="pill">+6 this month</div>
            </div>
            <div className="score-grid">
              {state.categories.map((category) => (
                <div key={category.name} className="score-item">
                  <div>
                    <p>{category.name}</p>
                    <h4>{category.score}</h4>
                  </div>
                  <span className="trend">{category.trend}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card stats">
            <div>
              <p className="eyebrow">Level</p>
              <h3>Level {state.user.level}</h3>
              <p className="subtle">{state.user.xp} / {state.user.xpGoal} XP</p>
              <div className="progress">
                <span style={{ width: `${xpCompletion}%` }} />
              </div>
            </div>
            <div>
              <p className="eyebrow">Streak</p>
              <h3>{state.user.streak} days</h3>
              <p className="subtle">Keep it alive tonight</p>
            </div>
            <div>
              <p className="eyebrow">Weekly progress</p>
              <h3>{state.user.weeklyProgress}/{state.user.weeklyGoal}</h3>
              <div className="progress light">
                <span style={{ width: `${weeklyCompletion}%` }} />
              </div>
              <p className="subtle">{weeklyCompletion}% of weekly target</p>
            </div>
          </div>
        </section>

        <section className="grid two">
          <div className="card tasks">
            <div className="card-header">
              <div>
                <p className="eyebrow">Today’s tasks</p>
                <h3>{completedTasks}/{state.tasks.length} complete</h3>
              </div>
              <span className="pill">{taskCompletion}% done</span>
            </div>
            <div className="task-list">
              {state.tasks.map((task) => (
                <button
                  key={task.id}
                  className={`task ${task.completed ? "done" : ""}`}
                  onClick={() => handleToggleTask(task.id)}
                >
                  <div>
                    <h4>{task.title}</h4>
                    <p>{task.detail}</p>
                    <span className="tag">{task.category}</span>
                  </div>
                  <div className="xp">+{task.xp} XP</div>
                </button>
              ))}
            </div>
          </div>

          <div className="card right-stack">
            <div className="card small">
              <p className="eyebrow">Social loop</p>
              <h3>Challenges & squads</h3>
              <div className="friend-list">
                {state.friends.map((friend) => (
                  <div key={friend.name} className="friend">
                    <div>
                      <h4>{friend.name}</h4>
                      <p>{friend.status}</p>
                    </div>
                    <span>{friend.streak}🔥</span>
                  </div>
                ))}
              </div>
              <button className="ghost full">Invite friend</button>
            </div>
            <div className="card small">
              <p className="eyebrow">Achievements</p>
              <h3>Milestones</h3>
              <ul className="achievement-list">
                {state.achievements.map((achievement) => (
                  <li key={achievement.title}>
                    <strong>{achievement.title}</strong>
                    <span>{achievement.detail}</span>
                  </li>
                ))}
              </ul>
              <button className="ghost full">View all</button>
            </div>
          </div>
        </section>

        <section className="card profile">
          <div>
            <h3>Profile snapshot</h3>
            <p className="subtle">Visible to friends with public-safe fields only.</p>
          </div>
          <div className="profile-grid">
            <div>
              <p className="eyebrow">Tasks completed</p>
              <h4>{state.user.weeklyProgress}</h4>
            </div>
            <div>
              <p className="eyebrow">Weekly streak goal</p>
              <h4>{state.user.weeklyGoal}</h4>
            </div>
            <div>
              <p className="eyebrow">Category focus</p>
              <h4>Stress resilience</h4>
            </div>
            <div>
              <p className="eyebrow">Privacy</p>
              <h4>Friends only</h4>
            </div>
          </div>
          <button className="primary">Edit profile</button>
        </section>
      </main>
    </div>
  );
}
