import { useLocalStorage } from './hooks/useLocalStorage';
import { isProjectList } from './guards';
import Header from './components/Header';
import Hero from './components/Hero';
import Resources from './components/Resources';
import Footer from './components/Footer';
import StatCard from './components/StatCard';
import ProjectSection from './components/ProjectSection';
import DeadlineSection from './components/DeadlineSection';
import WeatherCard from './components/WeatherCard';
import type { CurrentWeather, Deadline, LoadState, Project } from './types';

interface AppProps {
  projects: LoadState<Project[]>;
  deadlines: LoadState<Deadline[]>;
  weather: LoadState<CurrentWeather>;
  onRetryProjects: () => void;
  onRetryDeadlines: () => void;
}

const STORAGE_KEY = 'campusflow.week05.localProjects';

function withLocalProjects(state: LoadState<Project[]>, local: Project[]): LoadState<Project[]> {
  if (state.status !== 'success') return state;
  return { status: 'success', data: [...state.data, ...local] };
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
    <div className="bg-bg font-sans text-ink">
      <Header userName="Alex Student" userInitials="AZ" course="Web Programming" />
      <main>
        <Hero />

        <section className="container dashboard-section">
          <div className="section-heading">
            <div>
              <p className="section-kicker">OVERVIEW</p>
              <h2>Your workspace</h2>
            </div>
            <p className="section-description">
              A quick snapshot of what needs attention today.
            </p>
          </div>

          <div className="stats-grid">
            <StatCard
              index="01"
              label="Active projects"
              value={String(activeCount)}
              note="API + your projects"
            />
            <StatCard
              index="02"
              label="Tasks completed"
              value="18"
              note="+6 this week"
              tone="positive"
            />
            <StatCard
              index="03"
              label="Quiz average"
              value="84%"
              note="Last 4 quizzes"
            />
            <WeatherCard weather={weather} />
          </div>
        </section>

        <ProjectSection
          projects={combinedProjects}
          onRetry={onRetryProjects}
          onAdd={handleAddProject}
          disabled={projects.status !== 'success'}
        />

        <section className="container two-column-section">
          <section className="panel" id="deadlines">
            <div className="panel-heading">
              <div>
                <p className="section-kicker">DEADLINES</p>
                <h2>Coming up</h2>
              </div>
            </div>
            <DeadlineSection deadlines={deadlines} onRetry={onRetryDeadlines} />
          </section>
          <Resources />
        </section>
      </main>
      <Footer note="Week 5 — State & Forms" />
    </div>
  );
}

export default App;
