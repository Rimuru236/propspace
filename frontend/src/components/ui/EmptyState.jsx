export default function EmptyState({ title = 'Nothing here yet', message, action }) {
  return (
    <div className="flex flex-col items-center py-3xl px-xl bg-surface-container-low rounded-2xl text-center">
      <div className="w-20 h-20 rounded-full bg-surface-container-lowest flex items-center justify-center shadow-sm mb-xl">
        <span
          className="material-symbols-outlined text-primary"
          style={{ fontSize: '40px', fontVariationSettings: "'FILL' 1" }}
        >
          domain
        </span>
      </div>
      <h3 className="font-display font-bold text-h3 text-primary mb-md">{title}</h3>
      {message && (
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-2xl max-w-xl">{message}</p>
      )}
      {action}
    </div>
  );
}
