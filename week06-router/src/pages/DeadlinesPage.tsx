import type { Deadline, LoadState } from '../types';

interface DeadlinesPageProps {
  deadlines: LoadState<Deadline[]>;
  onRetry: () => void;
}

function DeadlinesPage({ deadlines }: DeadlinesPageProps) {
  return <h1>Deadlines — {deadlines.status}</h1>;
}

export default DeadlinesPage;
