import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const categoryColors: Record<Project['category'], string> = {
  Frontend: 'bg-[#e8f0fe] text-[#1a73e8]',
  API: 'bg-[#e6f4ea] text-[#137333]',
  JavaScript: 'bg-[#fef7e0] text-[#b06000]',
  Other: 'bg-[#f1f3f8] text-muted',
};

const statusColors: Record<Project['status'], string> = {
  active: 'bg-[#e6f4ea] text-[#137333]',
  done: 'bg-[#f1f3f8] text-muted',
};

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-card-header">
        <h3>{project.title}</h3>
        <span className={`badge ${statusColors[project.status]}`}>
          {project.status}
        </span>
      </div>
      <p>{project.description}</p>
      <div className="project-card-footer">
        <span className={`badge ${categoryColors[project.category]}`}>
          {project.category}
        </span>
        <span>{project.dueDate}</span>
      </div>
      <div className="progress-bar">
        <div
          className="progress-bar-fill"
          style={{ width: `${project.progress}%` }}
        />
      </div>
    </article>
  );
}

export default ProjectCard;