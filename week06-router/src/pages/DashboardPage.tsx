import Hero from '../components/Hero';
import StatCard from '../components/StatCard';
import DeadlineSection from '../components/DeadlineSection';
import Resources from '../components/Resources';
import type { CurrentWeather, Deadline, LoadState, } from '../types';

interface DashboardPageProps {
  deadlines: LoadState<Deadline[]>;
  weather: LoadState<CurrentWeather>;
  onRetryDeadlines: () => void;
  activeCount: string;
}

function DashboardPage({
  deadlines,
  weather,
  onRetryDeadlines,
  activeCount,
}: DashboardPageProps) {
  return (
    <>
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
            value={activeCount}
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
          <StatCard
            index="04"
            label="Rīga now"
            value={weather.status === 'success' ? `${Math.round(weather.data.temperature)}°C` : weather.status === 'loading' ? '…' : '–'}
            note={weather.status === 'success' ? `${weather.data.windSpeed} km/h` : weather.status === 'loading' ? 'Loading weather…' : 'Weather unavailable'}
            tone={weather.status === 'error' ? 'danger' : 'neutral'}
          />
        </div>
      </section>

      <section className="container dashboard-section" id="deadlines">
        <DeadlineSection
          deadlines={deadlines}
          onRetry={onRetryDeadlines}
          limit={3}
        />
      </section>

      <section className="container two-column-section" id="resources">
        <Resources />
      </section>
    </>
  );
}

export default DashboardPage;