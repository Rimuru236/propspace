const VARIANT_CLASSES = {
  primary: 'bg-secondary text-on-secondary hover:opacity-90 shadow-sm',
  secondary: 'border border-primary text-primary hover:bg-surface-container transition-colors',
  danger: 'border border-error text-error hover:bg-error-container transition-colors',
  ghost: 'text-on-surface-variant hover:bg-surface-container-low transition-colors',
  terracotta: 'bg-secondary text-on-secondary hover:opacity-90 shadow-md',
};

export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  className = '',
  disabled = false,
  loading = false,
  ...rest
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-sm px-lg py-sm rounded-lg font-button-text text-button-text transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {loading && (
        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}
