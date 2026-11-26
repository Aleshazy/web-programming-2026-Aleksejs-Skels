import { Link } from 'react-router';
import type { Project } from '../types';
import { categoryColors, statusColors } from '../projectStyles';

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card rounded-2xl border border-line bg-white p-6 shadow-sm">
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="text-lg font-bold text-ink">{project.title}</h3>
        <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase ${statusColors[project.status]}`}>
          {project.status}
        </span>
      </div>
      <p className="mb-4 text-sm text-muted">{project.description}</p>
      <div className="mb-4 flex items-center justify-between">
        <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${categoryColors[project.category]}`}>
          {project.category}
        </span>
        <span className="text-xs text-muted">{project.dueDate}</span>
      </div>
      <div className="mb-4 h-2 overflow-hidden rounded-full bg-[#eceef4]">
        <div className="h-full rounded-full bg-primary" style={{ width: `${project.progress}%` }} />
      </div>
      <Link to={`/projects/${project.id}`} className="inline-block text-sm font-bold text-primary hover:underline">
        Open project &rarr;
      </Link>
    </article>
  );
}

export default ProjectCard;