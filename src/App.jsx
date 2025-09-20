// src/App.jsx
import { useState } from "react";
import AddProject from "./components/AddProject.jsx";   // form component for adding a new project
import SearchBar from "./components/SearchBar.jsx";     // input component for searching projects
import ProjectList from "./components/ProjectList.jsx"; // list component for displaying all projects
import "./App.css";                                    // styling for layout + visuals

export default function App() {
  // ===== STATE =====
  const [projects, setProjects] = useState([]);  // stores all projects user adds
  const [searchTerm, setSearchTerm] = useState(""); // stores current search query

  // ===== HANDLERS =====
  // Adds a new project object into state.
  // Wraps input object with a unique id (crypto.randomUUID generates guaranteed unique string).
  // Uses functional setState to make sure we always prepend to latest state.
  const handleAddProject = (p) => {
    setProjects((prev) => [{ id: crypto.randomUUID(), ...p }, ...prev]);
  };

  // Returns filtered list of projects based on search term.
  // Both converted to lowercase so filtering isn’t case sensitive.
  const filtered = projects.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ===== RENDER =====
  return (
    <main className="app">
      {/* Header bar at top of app */}
      <header className="app__header">
        <h1>Personal Project Showcase App</h1>
      </header>

      <div className="app__body">
        {/* Section: Add Project form */}
        <section>
          {/* Pass down handler so AddProject can push data back up to App */}
          <AddProject onAdd={handleAddProject} />
        </section>

        {/* Section: Search + Project list */}
        <section>
          {/* Controlled SearchBar: parent owns value, passes setter */}
          <SearchBar value={searchTerm} onChange={setSearchTerm} />

          {/* ProjectList renders either the filtered projects or fallback msg */}
          <ProjectList projects={filtered} />
        </section>
      </div>
    </main>
  );
}
