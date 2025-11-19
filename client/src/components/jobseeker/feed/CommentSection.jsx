import { useState } from 'react'
import { MessageCircle, Send, ChevronDown, ChevronUp } from 'lucide-react'
import Avatar from '../shared/Avatar'
import { useSelector } from 'react-redux'

// Helper function to format timestamp
const formatTimestamp = (dateString) => {
  const date = new Date(dateString)
  const now = new Date()
  const diffInSeconds = Math.floor((now - date) / 1000)
  
  if (diffInSeconds < 60) return 'Just now'
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`
  if (diffInSeconds < 172800) return '1d ago'
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`
  
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function CommentSection({ 
  post, 
  onAddComment, 
  isAddingComment = false 
}) {
  const { user } = useSelector(state => state.auth)
  const [commentText, setCommentText] = useState('')
  const [showAllComments, setShowAllComments] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  const comments = post.comments || []
  const commentsCount = post.commentsCount || comments.length || 0
  const displayedComments = showAllComments ? comments : comments.slice(-3)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!commentText.trim()) return

    try {
      await onAddComment(post._id, commentText.trim())
      setCommentText('')
      setIsFocused(false)
    } catch (error) {
      console.error('Failed to add comment:', error)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="space-y-3">
      {/* Comment Input */}
      {user && (
        <div className="flex items-start gap-3">
          <Avatar name={user.fullName || user.name} size="sm" />
          <form onSubmit={handleSubmit} className="flex-1">
            <div className={`relative transition-all ${
              isFocused ? 'ring-2 ring-indigo-500 dark:ring-indigo-400' : ''
            } rounded-lg`}>
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={handleKeyDown}
                onFocus={() => setIsFocused(true)}
                onBlur={() => !commentText && setIsFocused(false)}
                placeholder="Write a comment..."
                rows={isFocused ? 3 : 1}
                className="w-full px-4 py-2.5 pr-12 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none resize-none text-sm transition-all"
                disabled={isAddingComment}
              />
              <button
                type="submit"
                disabled={!commentText.trim() || isAddingComment}
                className="absolute right-2 bottom-2 p-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                title="Send comment (Enter)"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            {isFocused && (
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Press Enter to post, Shift+Enter for new line
              </p>
            )}
          </form>
        </div>
      )}

      {/* Comments List */}
      {comments.length > 0 && (
        <div className="space-y-3">
          {/* Show More/Less Button */}
          {comments.length > 3 && (
            <button
              onClick={() => setShowAllComments(!showAllComments)}
              className="flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
            >
              {showAllComments ? (
                <>
                  <ChevronUp className="w-4 h-4" />
                  Show less
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" />
                  View all {commentsCount} comments
                </>
              )}
            </button>
          )}

          {/* Comments */}
          <div className="space-y-3">
            {displayedComments.map((comment, idx) => (
              <div key={comment._id || idx} className="flex items-start gap-3 group">
                <Avatar name={comment.userAvatar || comment.userName} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl px-4 py-2.5">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white mb-0.5">
                      {comment.userName}
                    </p>
                    <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap break-words">
                      {comment.content}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 mt-1 px-4">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {formatTimestamp(comment.createdAt)}
                    </span>
                    {/* Future: Add like and reply buttons */}
                    {/* <button className="text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      Like
                    </button>
                    <button className="text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      Reply
                    </button> */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {comments.length === 0 && (
        <div className="text-center py-6">
          <MessageCircle className="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
          <p className="text-sm text-gray-500 dark:text-gray-400">
            No comments yet. Be the first to comment!
          </p>
        </div>
      )}
    </div>
  )
}
