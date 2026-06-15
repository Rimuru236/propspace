import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-lg py-3xl text-center px-margin-desktop">
      <div className="w-20 h-20 rounded-full bg-surface-container flex items-center justify-center">
        <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: '40px' }}>
          search_off
        </span>
      </div>
      <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">
        Error 404
      </p>
      <h1 className="font-display font-bold text-h1 text-primary">Page not found</h1>
      <p className="max-w-sm font-body-md text-body-md text-on-surface-variant">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        to="/"
        className="bg-secondary text-on-secondary px-2xl py-md rounded-lg font-button-text text-button-text hover:opacity-90 transition-all shadow-sm active:scale-95"
      >
        Back to browsing
      </Link>
    </div>
  );
}
