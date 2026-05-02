import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Riya", score: 75 },
    { id: 2, name: "Aman", score: 35 },
  ]);

  // Update score
  const updateScore = (id, newScore) => {
    const updated = students.map((student) =>
      student.id === id ? { ...student, score: newScore } : student
    );
    setStudents(updated);
  };

  // Add new student
  const addStudent = (name, score) => {
    const newStudent = {
      id: students.length + 1,
      name,
      score: Number(score),
    };
    setStudents([...students, newStudent]);
  };

  return (
    <div className="container">
      <Header />
      <AddStudentForm addStudent={addStudent} />
      <StudentTable students={students} updateScore={updateScore} />
    </div>
  );
}

export default App;