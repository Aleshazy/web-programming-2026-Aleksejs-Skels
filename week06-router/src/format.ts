export function formatDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export function daysUntil(iso: string, today: Date = new Date()): number {
  const target = new Date(iso);
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const targetStart = new Date(target.getFullYear(), target.getMonth(), target.getDate());
  const diff = targetStart.getTime() - todayStart.getTime();
  return Math.round(diff / (1000 * 60 * 60 * 24));
}