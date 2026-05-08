import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import ProfileList from './components/ProfileList';
import Footer from './components/Footer';

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Amina Hassan",
      track: "Frontend Development",
      bio: "Learning React and building beautiful user interfaces. Passionate about creating accessible web experiences.",
      skillLevel: "Beginner",
      isActive: true,
    },
    {
      id: 2,
      name: "Kofi Mensah",
      track: "Backend Development",
      bio: "Working with APIs and databases. Specializing in Node.js and Express for building scalable server applications.",
      skillLevel: "Intermediate",
      isActive: false,
    },
    {
      id: 3,
      name: "Fatima Okonkwo",
      track: "Full Stack Development",
      bio: "Building end-to-end applications with modern technologies. Experienced in both frontend and backend development.",
      skillLevel: "Advanced",
      isActive: true,
    },
    {
      id: 4,
      name: "Kwame Asante",
      track: "Mobile Development",
      bio: "Creating cross-platform mobile apps using React Native. Focused on delivering smooth user experiences on iOS and Android.",
      skillLevel: "Intermediate",
      isActive: true,
    },
    {
      id: 5,
      name: "Zainab Musa",
      track: "Data Science",
      bio: "Analyzing data and building machine learning models. Using Python and various ML libraries to solve real-world problems.",
      skillLevel: "Beginner",
      isActive: false,
    },
    {
      id: 6,
      name: "Chidi Okafor",
      track: "DevOps Engineering",
      bio: "Automating deployment pipelines and managing cloud infrastructure. Experienced with Docker, Kubernetes, and AWS.",
      skillLevel: "Advanced",
      isActive: true,
    },
  ]);

  function toggleActive(id) {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === id
          ? { ...student, isActive: !student.isActive }
          : student
      )
    );
  }

  const activeStudents = students.filter(student => student.isActive).length;

  return (
    <div className="App">
      <Header />
      <ProfileList students={students} onToggleActive={toggleActive} />
      <Footer totalStudents={students.length} activeStudents={activeStudents} />
    </div>
  );
}

export default App;
