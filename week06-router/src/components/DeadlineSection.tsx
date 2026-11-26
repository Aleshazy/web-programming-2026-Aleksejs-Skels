import { Link } from 'react-router';
import type { Deadline, LoadState } from '../types';
import { LoadingBox, ErrorBox } from './StateBox';
import DeadlineItem from './DeadlineItem';

interface DeadlineSectionProps {
  deadlines: LoadState<Deadline[]>;
  onRetry: () => void;
  limit?: number;
}

function DeadlineSection({ deadlines, onRetry, limit }: DeadlineSectionProps) {
  if (deadlines.status === 'loading') {
    return <LoadingBox text="Loading deadlines…" />;
  }

  if (deadlines.status === 'error') {
    return <ErrorBox message={deadlines.message} onRetry={onRetry} />;
  }

  if (deadlines.data.length === 0) {
    return <p className="loading-text text-muted">No upcoming deadlines.</p>;
  }

  const sorted = [...deadlines.data].sort((a, b) => a.date.localeCompare(b.date));
  const visible = limit ? sorted.slice(0, limit) : sorted;

  return (
    <div>
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="section-kicker">{limit ? 'DEADLINES' : 'ALL DEADLINES'}</p>
          <h2 className="text-2xl font-bold text-ink">{limit ? 'Coming up' : 'All deadlines'}</h2>
        </div>
        {limit && (
          <Link to="/deadlines" className="text-sm font-bold text-primary hover:underline">
            See all &rarr;
          </Link>
        )}
      </div>
      <div className="deadline-list space-y-3">
        {visible.map((deadline) => (
          <DeadlineItem key={deadline.id} deadline={deadline} />
        ))}
      </div>
    </div>
  );
}

export default DeadlineSection;