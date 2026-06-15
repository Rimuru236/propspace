export default function InputField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  required = false,
  as = 'input',
  rows = 4,
  disabled = false,
  ...rest
}) {
  const Component = as === 'textarea' ? 'textarea' : 'input';

  return (
    <div className="flex flex-col gap-xs">
      {label && (
        <label htmlFor={name} className="font-label-md text-label-md text-on-surface-variant">
          {label}
          {required && <span className="text-error ml-xs">*</span>}
        </label>
      )}
      <Component
        id={name}
        name={name}
        type={as === 'input' ? type : undefined}
        rows={as === 'textarea' ? rows : undefined}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full bg-surface border rounded-lg px-md py-sm font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all disabled:bg-surface-container disabled:cursor-not-allowed disabled:opacity-70 ${
          error ? 'border-error focus:border-error' : 'border-outline-variant focus:border-primary'
        }`}
        {...rest}
      />
      {error && (
        <p className="flex items-center gap-xs font-body-sm text-body-sm text-error">
          <span className="material-symbols-outlined text-[16px]">error</span>
          {error}
        </p>
      )}
    </div>
  );
}
