function HabitItem({ habit, habits, setHabits, xp, setXp }) {

  const today = new Date().toDateString();
  const isDoneToday = habit.lastCompleted === today;

  const handleComplete = () => {
    if (isDoneToday) return;

    const updated = habits.map((h) => {
      if (h.id === habit.id) {

        let newStreak = 1;

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);

        if (h.lastCompleted === yesterday.toDateString()) {
          newStreak = h.streak + 1;
        }

        // 🎮 XP SYSTEM
        const earnedXp = 10 + newStreak * 5;
        setXp((prev) => prev + earnedXp);

        return {
          ...h,
          streak: newStreak,
          lastCompleted: today
        };
      }
      return h;
    });

    setHabits(updated);
  };

  const handleDelete = () => {
    setHabits((prev) => prev.filter((h) => h.id !== habit.id));
  };

  return (
    <div className="habit-card">
      
      <h3>✨ {habit.name}</h3>

      <p>🔥 Streak: {habit.streak}</p>

      {/* 🎮 COMPLETE BUTTON */}
      <button
        onClick={handleComplete}
        disabled={isDoneToday}
      >
        {isDoneToday ? "Done Today ✅" : "✔ Complete"}
      </button>

      {/* ❌ DELETE BUTTON */}
      <button onClick={handleDelete}>
        ❌ Delete
      </button>

    </div>
  );
}

export default HabitItem;