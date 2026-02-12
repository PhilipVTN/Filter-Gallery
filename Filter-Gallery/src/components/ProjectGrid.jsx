function ProjectCard({ project }) {
  return (
    <div className="card">
      <img src={project.image} alt={project.title} />
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div>
        {project.tech.map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>
      <div>
        <a href={project.demo} target="_blank">Demo</a>
        <a href={project.github} target="_blank">Code</a>
      </div>
    </div>
  );
}

export default function ProjectGrid({ projects }) {
  if (!projects.length) return <p style={{ textAlign: "center", marginTop: "20px" }}>😢 No projects found.</p>;

  return (
    <div className="grid">
      {projects.map((p) => (
        <ProjectCard key={p.id} project={p} />
      ))}
    </div>
  );
}