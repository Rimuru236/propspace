export default function SelectField({
  label,
  name,
  value,
  onChange,
  error,
  options,
  required = false,
  ...rest
}) {
  return (
    <div className="flex flex-col gap-xs">
      {label && (
        <label htmlFor={name} className="font-label-md text-label-md text-on-surface-variant">
          {label}
          {required && <span className="text-error ml-xs">*</span>}
        </label>
      )}
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full bg-surface border rounded-lg px-md py-sm font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all appearance-none ${
          error ? 'border-error focus:border-error' : 'border-outline-variant focus:border-primary'
        }`}
        {...rest}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="flex items-center gap-xs font-body-sm text-body-sm text-error">
          <span className="material-symbols-outlined text-[16px]">error</span>
          {error}
        </p>
      )}
    </div>
  );
}
