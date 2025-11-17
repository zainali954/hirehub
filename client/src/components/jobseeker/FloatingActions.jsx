import { Plus, MessageSquare, Upload } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { openModal } from '../../slices/uiSlice'

export default function FloatingActions() {
  const dispatch = useDispatch()

  return (
    <div className="fixed bottom-8 right-8 flex flex-col space-y-3 z-40">
      <button
        onClick={() => dispatch(openModal('newPostModal'))}
        className="group relative bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white p-4 rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
      >
        <Plus className="w-6 h-6" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 dark:bg-gray-800 text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
          New Post
        </span>
      </button>

      <button
        onClick={() => dispatch(openModal('askRecruiterModal'))}
        className="group relative bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white p-4 rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
      >
        <MessageSquare className="w-6 h-6" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 dark:bg-gray-800 text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
          Ask Recruiter
        </span>
      </button>

      <button
        onClick={() => dispatch(openModal('uploadResumeModal'))}
        className="group relative bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white p-4 rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
      >
        <Upload className="w-6 h-6" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 dark:bg-gray-800 text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
          Upload Resume
        </span>
      </button>
    </div>
  )
}
