import ProjectSection from '../components/ProjectSection';
import type { LoadState, Project } from '../types';

interface ProjectsPageProps {
  projects: LoadState<Project[]>;
  onRetry: () => void;
  onAdd: (project: Project) => void;
  disabled: boolean;
}

function ProjectsPage({ projects, onRetry, onAdd, disabled }: ProjectsPageProps) {
  return (
    <ProjectSection
      projects={projects}
      onRetry={onRetry}
      onAdd={onAdd}
      disabled={disabled}
    />
  );
}

export default ProjectsPage;