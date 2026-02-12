import { useState, useEffect } from "react";
import { projects } from "./data/projects";
import FilterBar from "./components/FilterBar";
import ProjectGrid from "./components/ProjectGrid";
import "./styles.css";

export default function App() {
  const [selectedTech, setSelectedTech] = useState("All");
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const techList = Array.from(new Set(projects.flatMap((p) => p.tech)));

  const filteredProjects = projects.filter((p) => {
    const matchesTech = selectedTech === "All" || p.tech.includes(selectedTech);
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchesTech && matchesSearch;
  });

  // Apply dark mode to body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="container">
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h1>My Projects</h1>
        <button className="button" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Filters */}
      <FilterBar
        techList={techList}
        selectedTech={selectedTech}
        onSelectTech={setSelectedTech}
        search={search}
        onSearchChange={setSearch}
      />

      {/* Project grid */}
      <ProjectGrid projects={filteredProjects} />
    </div>
  );
}