interface LoadingBoxProps { text: string; }
export function LoadingBox({ text }: LoadingBoxProps) {
  return <p className="loading-text text-muted" role="status">{text}</p>;
}
interface ErrorBoxProps { message: string; onRetry: () => void; }
export function ErrorBox({ message, onRetry }: ErrorBoxProps) {
  return (
    <div role="alert">
      <p className="error-text text-brand-red">{message}</p>
      <button className="retry-button mt-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold" onClick={onRetry}>Try again</button>
    </div>
  );
}
interface EmptyBoxProps { title: string; text: string; }
export function EmptyBox({ title, text }: EmptyBoxProps) {
  return <div><h3 className="text-lg font-semibold">{title}</h3><p className="text-muted">{text}</p></div>;
}
