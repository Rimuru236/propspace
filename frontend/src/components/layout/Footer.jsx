import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full py-xl px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-lg border-t border-outline-variant bg-surface-container-lowest mt-auto">
      <div className="flex flex-col items-center md:items-start gap-xs">
        <span className="font-display font-bold text-h4 text-primary">PropSpace</span>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          © {new Date().getFullYear()} PropSpace. All rights reserved.
        </p>
      </div>
      <div className="flex gap-xl">
        <Link
          to="/"
          className="text-on-surface-variant font-body-sm text-body-sm hover:text-secondary hover:underline decoration-secondary underline-offset-4 transition-all"
        >
          Browse
        </Link>
        <a
          href="#"
          className="text-on-surface-variant font-body-sm text-body-sm hover:text-secondary hover:underline decoration-secondary underline-offset-4 transition-all"
        >
          Terms
        </a>
        <a
          href="#"
          className="text-on-surface-variant font-body-sm text-body-sm hover:text-secondary hover:underline decoration-secondary underline-offset-4 transition-all"
        >
          Privacy
        </a>
      </div>
    </footer>
  );
}
