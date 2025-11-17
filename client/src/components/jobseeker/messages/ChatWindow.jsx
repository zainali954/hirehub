import { useState } from 'react'
import { Send, Paperclip, Briefcase } from 'lucide-react'
import Avatar from '../shared/Avatar'

const mockMessages = [
  { id: 1, sender: 'them', text: 'Hi! Thanks for applying to the Senior React Developer position.', timestamp: '10:30 AM' },
  { id: 2, sender: 'me', text: 'Thank you! I\'m very excited about this opportunity.', timestamp: '10:32 AM' },
  { id: 3, sender: 'them', text: 'Looking forward to our interview tomorrow at 2 PM!', timestamp: '10:35 AM' }
]

export default function ChatWindow({ conversation }) {
  const [message, setMessage] = useState('')
  const [messages] = useState(mockMessages)

  const handleSend = (e) => {
    e.preventDefault()
    if (message.trim()) {
      // Handle send message
      setMessage('')
    }
  }

  if (!conversation) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
        Select a conversation to start messaging
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center space-x-3">
        <Avatar name={conversation.avatar} size="sm" />
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 dark:text-white">{conversation.name}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
            <Briefcase className="w-3 h-3 mr-1" />
            {conversation.role}
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${msg.sender === 'me' ? 'bg-indigo-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white'}`}>
              <p>{msg.text}</p>
              <p className={`text-xs mt-1 ${msg.sender === 'me' ? 'text-indigo-100' : 'text-gray-500 dark:text-gray-400'}`}>
                {msg.timestamp}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <button type="button" className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition">
            <Paperclip className="w-5 h-5" />
          </button>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-all"
          />
          <button type="submit" className="p-2 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white rounded-xl transition">
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  )
}
