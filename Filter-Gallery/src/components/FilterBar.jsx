export default function FilterBar({ techList, selectedTech, onSelectTech, search, onSearchChange }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      {/* Tech buttons */}
      <div style={{ marginBottom: "10px" }}>
        <button
          className={`button ${selectedTech === "All" ? "active" : ""}`}
          onClick={() => onSelectTech("All")}
        >
          All
        </button>
        {techList.map((tech) => (
          <button
            key={tech}
            className={`button ${selectedTech === tech ? "active" : ""}`}
            onClick={() => onSelectTech(tech)}
          >
            {tech}
          </button>
        ))}
      </div>

      {/* Search input */}
      <input
        type="text"
        placeholder="Search projects..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
}