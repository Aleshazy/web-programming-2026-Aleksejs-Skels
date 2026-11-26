import type { ProjectFilter } from '../types';

interface ProjectFiltersProps {
  current: ProjectFilter;
  onChange: (filter: ProjectFilter) => void;
}

function ProjectFilters({ current, onChange }: ProjectFiltersProps) {
  const filters: ProjectFilter[] = ['all', 'active', 'done'];

  return (
    <div className="filter-group" aria-label="Project filters">
      {filters.map((f) => (
        <button
          key={f}
          className={`filter-button ${current === f ? 'active' : ''}`}
          onClick={() => onChange(f)}
          aria-pressed={current === f}
        >
          {f === 'all' ? 'All' : f === 'active' ? 'Active' : 'Done'}
        </button>
      ))}
    </div>
  );
}

export default ProjectFilters;
