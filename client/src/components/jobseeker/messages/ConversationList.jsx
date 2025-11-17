import Avatar from '../shared/Avatar'

export default function ConversationList({ conversations, selectedId, onSelect }) {
  return (
    <div className="h-full overflow-y-auto">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Messages</h2>
      </div>
      
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {conversations.map(conv => (
          <button
            key={conv.id}
            onClick={() => onSelect(conv)}
            className={`w-full p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition ${selectedId === conv.id ? 'bg-indigo-50 dark:bg-indigo-900/20' : ''}`}
          >
            <div className="flex items-start space-x-3">
              <Avatar name={conv.avatar} size="md" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white truncate">{conv.name}</h3>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{conv.timestamp}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{conv.role}</p>
                <p className="text-sm text-gray-500 dark:text-gray-500 truncate mt-1">{conv.lastMessage}</p>
              </div>
              {conv.unread && (
                <div className="w-2 h-2 bg-indigo-600 rounded-full flex-shrink-0"></div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
