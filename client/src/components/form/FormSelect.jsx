export default function FormSelect({
  label,
  name,
  options = [],
  value,
  onChange,
  error,
  required = false,
  disabled = false,
  placeholder = 'Select an option',
  helperText,
  ...props
}) {
  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={name} className="block text-sm font-medium mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`w-full rounded-lg border px-3 py-2 text-sm transition-colors appearance-none
          ${
            error
              ? 'border-red-500 bg-red-50 dark:bg-red-900/20 focus:border-red-600 dark:focus:border-red-400'
              : 'border-gray-300 dark:border-gray-600 bg-white/60 dark:bg-gray-900/60 focus:border-indigo-500 dark:focus:border-indigo-400'
          }
          focus:outline-none focus:ring-1 focus:ring-indigo-500
          disabled:bg-gray-100/60 dark:disabled:bg-gray-900/60 disabled:cursor-not-allowed disabled:opacity-50
        `}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23333' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 8px center',
          paddingRight: '32px'
        }}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      {helperText && !error && <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">{helperText}</p>}
    </div>
  )
}
