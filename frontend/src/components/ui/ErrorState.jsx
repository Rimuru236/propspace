export default function ErrorState({ title = 'Something went wrong', message, onRetry }) {
  return (
    <div className="flex flex-col items-center py-3xl px-xl bg-error-container/20 rounded-xl border border-error/20 text-center">
      <div className="w-16 h-16 rounded-full bg-error-container flex items-center justify-center mb-lg">
        <span className="material-symbols-outlined text-error" style={{ fontSize: '32px' }}>
          warning
        </span>
      </div>
      <h3 className="font-display font-bold text-h4 text-primary mb-sm">{title}</h3>
      {message && <p className="font-body-md text-body-md text-on-surface-variant max-w-sm mb-lg">{message}</p>}
      {onRetry && (
        <button
          onClick={onRetry}
          className="border border-error text-error px-lg py-sm rounded-lg font-button-text text-button-text hover:bg-error-container transition-colors"
        >
          Try again
        </button>
      )}
    </div>
  );
}
