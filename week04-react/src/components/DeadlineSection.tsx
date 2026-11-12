import type { Deadline, LoadState } from '../types';
import { LoadingBox, ErrorBox } from './StateBox';
import DeadlineItem from './DeadlineItem';
interface DeadlineSectionProps { deadlines: LoadState<Deadline[]>; onRetry: () => void; }
function DeadlineSection({ deadlines, onRetry }: DeadlineSectionProps) {
  if (deadlines.status === 'loading') return <LoadingBox text="Loading deadlines…" />;
  if (deadlines.status === 'error') return <ErrorBox message={deadlines.message} onRetry={onRetry} />;
  if (deadlines.data.length === 0) return <p className="loading-text text-muted">No upcoming deadlines.</p>;
  const sorted = [...deadlines.data].sort((a, b) => a.date.localeCompare(b.date));
  return <div className="deadline-list">{sorted.map((deadline) => <DeadlineItem key={deadline.id} deadline={deadline} />)}</div>;
}
export default DeadlineSection;
