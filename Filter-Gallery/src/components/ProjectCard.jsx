export default function ProjectCard({ project }) {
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