import { Link, useParams } from 'react-router';
import { LoadingBox, ErrorBox, EmptyBox } from '../components/StateBox';
import { categoryColors, statusColors } from '../projectStyles';
import { formatDate, daysUntil } from '../format';
import type { LoadState, Project } from '../types';

const TODAY = new Date();

interface ProjectDetailsPageProps {
  projects: LoadState<Project[]>;
  onRetry: () => void;
}

function ProjectDetailsPage({ projects, onRetry }: ProjectDetailsPageProps) {
  const { projectId } = useParams();

  if (projects.status === 'loading') {
    return (
      <section className="container py-16">
        <LoadingBox text="Loading project…" />
      </section>
    );
  }

  if (projects.status === 'error') {
    return (
      <section className="container py-16">
        <ErrorBox message={projects.message} onRetry={onRetry} />
      </section>
    );
  }

  const project = projects.data.find((p) => p.id === projectId);

  if (!project) {
    return (
      <section className="container py-16">
        <EmptyBox
          title="Project not found"
          text={`No project with id "${projectId ?? 'unknown'}" exists.`}
        />
      </section>
    );
  }

  const days = daysUntil(project.dueDate, TODAY);
  const formattedDate = formatDate(project.dueDate);

  let dateText: string;
  if (project.status === 'done') {
    dateText = `Submitted ${formattedDate}`;
  } else if (days < 0) {
    dateText = `Overdue since ${formattedDate}`;
  } else if (days === 0) {
    dateText = `Due today (${formattedDate})`;
  } else if (days === 1) {
    dateText = `Due tomorrow (${formattedDate})`;
  } else {
    dateText = `Due ${formattedDate} — in ${days} days`;
  }

  return (
    <section className="container py-16">
      <Link to="/projects" className="inline-block text-sm font-bold text-primary hover:underline">
        &larr; All projects
      </Link>

      <article className="mt-6 rounded-2xl border border-line bg-white p-8 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${statusColors[project.status]}`}>
            {project.status}
          </span>
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${categoryColors[project.category]}`}>
            {project.category}
          </span>
        </div>

        <h1 className="text-3xl font-bold text-ink">{project.title}</h1>
        <p className="mt-4 max-w-[650px] text-base text-muted">{project.description}</p>

        <div className="mt-8">
          <p className="text-sm text-muted">Due date</p>
          <p className="mt-1 text-lg font-semibold text-ink">{dateText}</p>
        </div>

        <div className="mt-8">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm text-muted">Progress</p>
            <strong className="text-lg text-ink">{project.progress}%</strong>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-[#eceef4]">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>
      </article>
    </section>
  );
}

export default ProjectDetailsPage;