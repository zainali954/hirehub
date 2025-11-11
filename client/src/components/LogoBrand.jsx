import { Link } from 'react-router-dom'

export default function LogoBrand() {
  return (
    <Link to="/" className="flex items-center gap-2">
      <div className="h-8 w-8 rounded bg-gradient-to-br from-indigo-500 to-fuchsia-500" />
      <span className="font-semibold text-lg text-gray-900">HireHub</span>
    </Link>
  )
}




