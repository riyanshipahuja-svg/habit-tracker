import HabitItem from './HabitItem';

function HabitList({ habits, setHabits, xp, setXp }) {
  return (
    <div className="habit-list">
      {habits.length === 0 ? (
        <p className="empty-text">No habits yet 🚀</p>
      ) : (
        habits.map((habit) => (
          <HabitItem
            key={habit.id}
            habit={habit}
            habits={habits}
            setHabits={setHabits}
            xp={xp}
            setXp={setXp}
          />
        ))
      )}
    </div>
  );
}

export default HabitList;