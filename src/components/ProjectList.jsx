import ProjectCard from "./ProjectCard.jsx";

export default function ProjectList({ projects }) {
  if (projects.length === 0) return <p>No projects yet.</p>;
  return (
    <ul>
      {projects.map(p => (
        <li key={p.id}><ProjectCard project={p} /></li>
      ))}
    </ul>
  );
}
