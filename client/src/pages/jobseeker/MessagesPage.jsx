import { useState } from 'react'
import PageLayout from '../../components/jobseeker/shared/PageLayout'
import PageContainer from '../../components/jobseeker/shared/PageContainer'
import ConversationList from '../../components/jobseeker/messages/ConversationList'
import ChatWindow from '../../components/jobseeker/messages/ChatWindow'

const mockConversations = [
  { id: 1, name: 'Sarah Johnson', role: 'Senior Recruiter at TechCorp', avatar: 'SJ', lastMessage: 'Looking forward to our interview!', timestamp: '2m ago', unread: true },
  { id: 2, name: 'Mike Chen', role: 'HR Manager at DesignHub', avatar: 'MC', lastMessage: 'Thanks for your application', timestamp: '1h ago', unread: false }
]

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(mockConversations[0])

  return (
    <PageLayout showFloatingActions={false}>
      <PageContainer maxWidth="7xl" className="py-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden" style={{ height: 'calc(100vh - 140px)' }}>
          <div className="grid grid-cols-3 h-full">
            <div className="col-span-1 border-r border-gray-200 dark:border-gray-700">
              <ConversationList 
                conversations={mockConversations}
                selectedId={selectedConversation?.id}
                onSelect={setSelectedConversation}
              />
            </div>
            <div className="col-span-2">
              <ChatWindow conversation={selectedConversation} />
            </div>
          </div>
        </div>
      </PageContainer>
    </PageLayout>
  )
}
