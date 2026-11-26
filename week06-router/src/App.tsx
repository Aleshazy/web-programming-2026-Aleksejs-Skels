import { Route, Routes } from 'react-router';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';
import DeadlinesPage from './pages/DeadlinesPage';
import NotFoundPage from './pages/NotFoundPage';
import { useLocalStorage } from './hooks/useLocalStorage';
import { isProjectList } from './guards';
import type { CurrentWeather, Deadline, LoadState, Project } from './types';

const STORAGE_KEY = 'campusflow.week06.localProjects';

function withLocalProjects(state: LoadState<Project[]>, local: Project[]): LoadState<Project[]> {
  if (state.status !== 'success') return state;
  return { status: 'success', data: [...state.data, ...local] };
}

interface AppProps {
  projects: LoadState<Project[]>;
  deadlines: LoadState<Deadline[]>;
  weather: LoadState<CurrentWeather>;
  onRetryProjects: () => void;
  onRetryDeadlines: () => void;
}

function App({ projects, deadlines, weather, onRetryProjects, onRetryDeadlines }: AppProps) {
  const [localProjects, setLocalProjects] = useLocalStorage<Project[]>(STORAGE_KEY, [], isProjectList);

  const combinedProjects = withLocalProjects(projects, localProjects);

  const activeCount =
    combinedProjects.status === 'success'
      ? combinedProjects.data.filter((p) => p.status === 'active').length
      : combinedProjects.status === 'loading'
      ? '…'
      : '–';

  function handleAddProject(project: Project): void {
    setLocalProjects([...localProjects, project]);
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          index
          element={
            <DashboardPage
              deadlines={deadlines}
              weather={weather}
              onRetryDeadlines={onRetryDeadlines}
              activeCount={String(activeCount)}
            />
          }
        />
        <Route
          path="projects"
          element={
            <ProjectsPage
              projects={combinedProjects}
              onRetry={onRetryProjects}
              onAdd={handleAddProject}
              disabled={projects.status !== 'success'}
            />
          }
        />
        <Route
          path="projects/:projectId"
          element={
            <ProjectDetailsPage
              projects={combinedProjects}
              onRetry={onRetryProjects}
            />
          }
        />
        <Route
          path="deadlines"
          element={
            <DeadlinesPage
              deadlines={deadlines}
              onRetry={onRetryDeadlines}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;