import { useState } from "react";
import "./App.css";

export default function App() {
  const [mentors] = useState([
    {
      id: 1,
      name: "Anita Sharma",
      skill: "Resume Review",
      rate: 499,
      rating: 4.8,
    },
    {
      id: 2,
      name: "Rahul Verma",
      skill: "Mock Interview - Frontend Dev",
      rate: 699,
      rating: 4.9,
    },
    {
      id: 3,
      name: "Sneha Kapoor",
      skill: "Code Review - React Project",
      rate: 599,
      rating: 4.7,
    },
  ]);

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1 className="logo">SkillMentor</h1>
        <nav className="nav">
          <button>Home</button>
          <button>Find Mentors</button>
          <button>Dashboard</button>
          <button className="login-btn">Login</button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h2>On-Demand Mentorship, Anytime 🚀</h2>
        <p>
          Connect with industry professionals for focused 30-min sessions on
          resume review, mock interviews, code reviews, and more.
        </p>
        <button className="primary-btn">Find a Mentor</button>
      </section>

      {/* Search Mentors */}
      <section className="mentors-section">
        <input
          type="text"
          placeholder="Search by skill or mentor name..."
          className="search-input"
        />
        <div className="mentor-grid">
          {mentors.map((m) => (
            <div key={m.id} className="mentor-card">
              <div className="avatar">👤</div>
              <h3>{m.name}</h3>
              <p className="skill">{m.skill}</p>
              <p className="rate">₹{m.rate}/session</p>
              <p className="rating">⭐ {m.rating}</p>
              <button className="primary-btn">Book Session</button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 SkillMentor. All rights reserved.</p>
      </footer>
    </div>
  );
}
