export default function ProjectCard({ project }) {
  // Destructure fields from project object for convenience
  const { title, description, imageUrl } = project;

  return (
    <article>
      {/* Show thumbnail if provided; fallback to generic placeholder */}
      <img src={imageUrl || "https://via.placeholder.com/64"} alt="" />

      {/* Text block with project title + description */}
      <aside>
        <h2>{title}</h2>
        <p>{description}</p>
      </aside>
    </article>
  );
}
