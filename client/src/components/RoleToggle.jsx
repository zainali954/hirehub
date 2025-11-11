export default function RoleToggle({ value, onChange }) {
  return (
    <div className="inline-flex rounded-lg border p-1 bg-gray-50">
      {['seeker', 'company'].map((r) => (
        <button
          key={r}
          type="button"
          onClick={() => onChange(r)}
          className={`px-4 py-2 rounded-md text-sm transition ${value === r ? 'bg-white text-gray-900 shadow' : 'text-gray-600 hover:text-gray-900'}`}
        >
          {r === 'seeker' ? 'Job Seeker' : 'Company'}
        </button>
      ))}
    </div>
  )
}




