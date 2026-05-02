import { useState, useEffect } from 'react';
import HabitForm from './components/HabitForm';
import HabitList from './components/HabitList';

function App() {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem('habits');
    return saved ? JSON.parse(saved) : [];
  });

  const [xp, setXp] = useState(() => {
    const savedXp = localStorage.getItem('xp');
    return savedXp ? JSON.parse(savedXp) : 0;
  });

  // 💾 Save habits
  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  // 💾 Save XP
  useEffect(() => {
    localStorage.setItem('xp', JSON.stringify(xp));
  }, [xp]);

  return (
    <div className="container">
      <h1>Habit Tracker </h1>

      {/* 🎮 XP + LEVEL */}
      <p>XP: {xp}</p>
      <p>Level: {Math.floor(xp / 100) + 1}</p>
      <div>Progress: {xp % 100}/100</div>

      <HabitForm setHabits={setHabits} />

      <HabitList
        habits={habits}
        setHabits={setHabits}
        xp={xp}
        setXp={setXp}
      />
    </div>
  );
}

export default App;