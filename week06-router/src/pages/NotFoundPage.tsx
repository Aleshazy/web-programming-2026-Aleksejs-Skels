import { Link, useLocation } from 'react-router';

function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <div className="container py-16 text-center">
      <h1 className="text-4xl font-bold text-ink">Page not found</h1>
      <p className="mt-4 text-muted">
        The page <code className="rounded bg-[#f1f3f8] px-2 py-1 text-sm">{pathname}</code> does not exist.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-6 text-sm font-bold text-white"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}

export default NotFoundPage;