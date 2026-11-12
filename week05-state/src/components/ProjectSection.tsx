import { useState } from 'react';
import type { LoadState, Project, ProjectFilter } from '../types';
import ProjectList from './ProjectList';
import ProjectFilters from './ProjectFilters';
import AddProjectForm from './AddProjectForm';

interface ProjectSectionProps {
  projects: LoadState<Project[]>;
  onRetry: () => void;
  onAdd: (project: Project) => void;
  disabled: boolean;
}

function ProjectSection({ projects, onRetry, onAdd, disabled }: ProjectSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');

  function handleAdd(project: Project): void {
    onAdd(project);
    setFilter('all');
  }

  return (
    <section className="container dashboard-section" id="projects">
      <div className="section-heading project-heading">
        <div>
          <p className="section-kicker">PROJECTS</p>
          <h2>Current work</h2>
        </div>
        <ProjectFilters current={filter} onChange={setFilter} />
      </div>
      
      <ProjectList state={projects} filter={filter} onRetry={onRetry} />
      
      <div className="mt-8">
        <AddProjectForm disabled={disabled} onAdd={handleAdd} />
      </div>
    </section>
  );
}

export default ProjectSection;
