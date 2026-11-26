import type { LoadState, Project } from '../types';

interface ProjectDetailsPageProps {
  projects: LoadState<Project[]>;
  onRetry: () => void;
}

function ProjectDetailsPage({ projects }: ProjectDetailsPageProps) {
  return <h1>Project Details — {projects.status}</h1>;
}

export default ProjectDetailsPage;
