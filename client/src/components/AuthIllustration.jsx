import { useEffect } from 'react'
import { animate } from 'motion'

export default function AuthIllustration({ title = 'Join HireHub', subtitle = 'Build your career or your team with confidence.' }) {
  useEffect(() => {
    const bubbles = document.querySelectorAll('[data-bubble]')
    animate(bubbles, { transform: ['translateY(0px)', 'translateY(-6px)', 'translateY(0px)'] }, { duration: 6, delay: i => i * 0.3, repeat: Infinity })
  }, [])

  return (
    <div className="relative h-full w-full overflow-hidden p-10">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-white to-fuchsia-50" />
      <div className="max-w-md">
        <div className="h-10 w-10 rounded bg-gradient-to-br from-indigo-500 to-fuchsia-500 mb-6" />
        <h1 className="text-3xl font-bold leading-tight">{title}</h1>
        <p className="mt-3 text-gray-600">{subtitle}</p>
      </div>
      <div className="absolute -right-10 -bottom-10 h-60 w-60 rounded-full bg-gradient-to-br from-indigo-200 to-fuchsia-200 blur-2xl opacity-70" />
      <div className="absolute left-10 bottom-16 h-8 w-8 rounded-full bg-indigo-400/50" data-bubble />
      <div className="absolute left-20 bottom-36 h-5 w-5 rounded-full bg-fuchsia-400/50" data-bubble />
      <div className="absolute left-40 bottom-24 h-6 w-6 rounded-full bg-indigo-300/60" data-bubble />
    </div>
  )
}




