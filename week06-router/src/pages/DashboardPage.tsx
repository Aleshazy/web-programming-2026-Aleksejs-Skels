import type { CurrentWeather, Deadline, LoadState, Project } from '../types';

interface DashboardPageProps {
  projects: LoadState<Project[]>;
  deadlines: LoadState<Deadline[]>;
  weather: LoadState<CurrentWeather>;
  onRetryProjects: () => void;
  onRetryDeadlines: () => void;
}

function DashboardPage({ projects, deadlines, weather }: DashboardPageProps) {
  return <h1>Dashboard — {projects.status} / {deadlines.status} / {weather.status}</h1>;
}

export default DashboardPage;
