import type { LoadState, Project } from '../types';

interface ProjectsPageProps {
  projects: LoadState<Project[]>;
  onRetry: () => void;
  onAdd: (project: Project) => void;
  disabled: boolean;
}

function ProjectsPage({ projects }: ProjectsPageProps) {
  return <h1>Projects — {projects.status}</h1>;
}

export default ProjectsPage;
