import type { LoadState, Project, ProjectFilter } from '../types';
import { LoadingBox, ErrorBox, EmptyBox } from './StateBox';
import ProjectCard from './ProjectCard';

interface ProjectListProps {
  state: LoadState<Project[]>;
  filter: ProjectFilter;
  onRetry: () => void;
}

function ProjectList({ state, filter, onRetry }: ProjectListProps) {
  if (state.status === 'loading') {
    return <LoadingBox text="Loading projects…" />;
  }

  if (state.status === 'error') {
    return <ErrorBox message={state.message} onRetry={onRetry} />;
  }

  const visible =
    filter === 'all'
      ? state.data
      : state.data.filter((p) => p.status === filter);

  if (visible.length === 0) {
    return (
      <EmptyBox
        title="No projects"
        text={filter === 'all' ? 'No projects yet.' : `No ${filter} projects.`}
      />
    );
  }

  return (
    <div className="projects-grid">
      {visible.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}

export default ProjectList;