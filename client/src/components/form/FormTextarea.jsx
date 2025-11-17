export default function FormTextarea({
  label,
  name,
  placeholder,
  value,
  onChange,
  error,
  required = false,
  disabled = false,
  helperText,
  rows = 4,
  maxLength,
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
      <textarea
        id={name}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        rows={rows}
        maxLength={maxLength}
        className={`w-full rounded-lg border px-3 py-2 text-sm resize-vertical transition-colors
          ${
            error
              ? 'border-red-500 bg-red-50 dark:bg-red-900/20 focus:border-red-600 dark:focus:border-red-400'
              : 'border-gray-300 dark:border-gray-600 bg-white/60 dark:bg-gray-900/60 focus:border-indigo-500 dark:focus:border-indigo-400'
          }
          focus:outline-none focus:ring-1 focus:ring-indigo-500
          disabled:bg-gray-100/60 dark:disabled:bg-gray-900/60 disabled:cursor-not-allowed disabled:opacity-50
        `}
        {...props}
      />
      <div className="flex justify-between items-center mt-1">
        <div>
          {error && <p className="text-red-500 text-xs">{error}</p>}
          {helperText && !error && <p className="text-gray-500 dark:text-gray-400 text-xs">{helperText}</p>}
        </div>
        {maxLength && (
          <p className="text-gray-400 dark:text-gray-500 text-xs">
            {value.length}/{maxLength}
          </p>
        )}
      </div>
    </div>
  )
}
