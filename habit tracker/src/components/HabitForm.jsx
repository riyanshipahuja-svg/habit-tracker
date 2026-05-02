import { useState } from 'react';

function HabitForm({ setHabits }) {
  const [input, setInput] = useState('');

  const handleAdd = () => {
    if (!input.trim()) return;

    const newHabit = {
      id: Date.now(),
      name: input,
      streak: 0,
      lastCompleted: null
    };

    setHabits((prev) => [...prev, newHabit]);
    setInput('');
  };

  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter habit..."
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default HabitForm;