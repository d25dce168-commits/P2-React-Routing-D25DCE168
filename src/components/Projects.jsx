function Projects() {
  const projects = [
    "Student Management System",
    "GreenFarm",
    "Portfolio Website"
  ];

  return (
    <section>
      <h2>Projects</h2>

      <ul>
        {projects.map((project) => (
          <li key={project}>{project}</li>
        ))}
      </ul>
    </section>
  );
}

export default Projects;