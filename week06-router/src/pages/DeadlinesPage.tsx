import DeadlineSection from '../components/DeadlineSection';
import type { Deadline, LoadState } from '../types';

interface DeadlinesPageProps {
  deadlines: LoadState<Deadline[]>;
  onRetry: () => void;
}

function DeadlinesPage({ deadlines, onRetry }: DeadlinesPageProps) {
  return (
    <section className="container dashboard-section">
      <DeadlineSection
        deadlines={deadlines}
        onRetry={onRetry}
      />
    </section>
  );
}

export default DeadlinesPage;