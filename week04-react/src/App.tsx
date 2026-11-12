import Header from './components/Header';
import Hero from './components/Hero';
import Resources from './components/Resources';
import Footer from './components/Footer';
import StatCard from './components/StatCard';
import ProjectList from './components/ProjectList';
import DeadlineSection from './components/DeadlineSection';
import WeatherCard from './components/WeatherCard';
import type { CurrentWeather, Deadline, LoadState, Project } from './types';
export default App;

interface AppProps {
  projects: LoadState<Project[]>;
  deadlines: LoadState<Deadline[]>;
  weather: LoadState<CurrentWeather>;
  onRetryProjects: () => void;
  onRetryDeadlines: () => void;
}

function App({ projects, deadlines, weather, onRetryProjects, onRetryDeadlines }: AppProps) {
  const activeCount =
    projects.status === 'success'
      ? projects.data.filter((p) => p.status === 'active').length
      : projects.status === 'loading'
      ? '…'
      : '–';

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

        <section className="container dashboard-section" id="projects">
          <div className="section-heading project-heading">
            <div>
              <p className="section-kicker">PROJECTS</p>
              <h2>Current work</h2>
            </div>
          </div>
          <ProjectList
            state={projects}
            filter="all"
            onRetry={onRetryProjects}
          />
        </section>

        <section className="container two-column-section">
          <section className="panel" id="deadlines">
            <div className="panel-heading">
              <div>
                <p className="section-kicker">DEADLINES</p>
                <h2>Coming up</h2>
              </div>
            </div>
            <DeadlineSection
              deadlines={deadlines}
              onRetry={onRetryDeadlines}
            />
          </section>
          <Resources />
        </section>
      </main>
      <Footer note="Week 4 — React Components" />
    </div>
  );
}

