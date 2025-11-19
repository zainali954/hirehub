import { Heart, MessageCircle, Share2, FileText, BookOpen, Award, HelpCircle, Edit2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPosts, likePost, addComment } from '../../../slices/postsSlice'
import { fetchCurrentUser } from '../../../slices/authSlice'
import Card from '../shared/Card'
import Avatar from '../shared/Avatar'
import Badge from '../shared/Badge'
import ApplicationLoader from '../shared/ApplicationLoader'
import EditPostModal from './EditPostModal'
import CommentSection from './CommentSection'

const postTypeConfig = {
  update: { icon: FileText, label: 'Update', color: 'text-gray-600 dark:text-gray-400' },
  article: { icon: BookOpen, label: 'Article', color: 'text-indigo-600 dark:text-indigo-400' },
  achievement: { icon: Award, label: 'Achievement', color: 'text-amber-600 dark:text-amber-400' },
  question: { icon: HelpCircle, label: 'Question', color: 'text-green-600 dark:text-green-400' }
}

// Helper function to format timestamp
const formatTimestamp = (dateString) => {
  const date = new Date(dateString)
  const now = new Date()
  const diffInHours = Math.floor((now - date) / (1000 * 60 * 60))
  
  if (diffInHours < 1) return 'Just now'
  if (diffInHours < 24) return `${diffInHours}h ago`
  if (diffInHours < 48) return '1d ago'
  return `${Math.floor(diffInHours / 24)}d ago`
}

export default function FeedPostsList() {
  const dispatch = useDispatch()
  const { posts, loading, error, pagination } = useSelector(state => state.posts)
  const { user } = useSelector(state => state.auth)
  const [lastPostCount, setLastPostCount] = useState(0)
  const [editingPost, setEditingPost] = useState(null)
  const [expandedComments, setExpandedComments] = useState({})
  const [addingComment, setAddingComment] = useState({})

  useEffect(() => {
    dispatch(fetchPosts())
    
    // Fetch current user to ensure we have the latest user data
    if (!user || !user._id) {
      dispatch(fetchCurrentUser())
    }
  }, [dispatch, user])

  // Track new posts being added
  useEffect(() => {
    if (posts.length > lastPostCount && lastPostCount > 0) {
      // A new post was added, scroll to top smoothly
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    setLastPostCount(posts.length)
  }, [posts.length, lastPostCount])



  const handleLike = async (postId) => {
    try {
      await dispatch(likePost(postId)).unwrap()
    } catch (error) {
      console.error('Failed to like post:', error)
    }
  }

  const handleAddComment = async (postId, content) => {
    if (!content?.trim()) return

    setAddingComment(prev => ({ ...prev, [postId]: true }))

    try {
      await dispatch(addComment({ postId, content })).unwrap()
      // Ensure comments are visible after adding
      setExpandedComments(prev => ({ ...prev, [postId]: true }))
    } catch (error) {
      console.error('Failed to add comment:', error)
      throw error
    } finally {
      setAddingComment(prev => ({ ...prev, [postId]: false }))
    }
  }

  const toggleComments = (postId) => {
    setExpandedComments(prev => ({ ...prev, [postId]: !prev[postId] }))
  }

  const handleEditPost = (post) => {
    setEditingPost(post)
  }

  if (loading && posts.length === 0) {
    return (
      <div className="flex justify-center py-8">
        <ApplicationLoader />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600 dark:text-red-400">Error loading posts: {error}</p>
        <button 
          onClick={() => dispatch(fetchPosts())}
          className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {posts.map(post => {
        const PostTypeIcon = postTypeConfig[post.type].icon
        const isLiked = post.isLiked || false
        // More flexible user ID comparison
        const isMyPost = user && (
          post.author.userId === user._id || 
          post.author.userId === user.userId ||
          post.author.userId?.toString() === user._id?.toString() ||
          post.author.userId?.toString() === user.userId?.toString()
        )
        

        
        return (
          <Card key={post._id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-3">
                <Avatar name={post.author.avatar} size="md" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white">{post.author.name}</h3>
                    {isMyPost && (
                      <span className="px-2 py-0.5 text-xs font-medium bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full">
                        You
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{post.author.role}</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500">{formatTimestamp(post.createdAt)}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                {/* Post Type Badge */}
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                  <PostTypeIcon className={`w-4 h-4 ${postTypeConfig[post.type].color}`} />
                  <span className={`text-xs font-medium ${postTypeConfig[post.type].color}`}>
                    {postTypeConfig[post.type].label}
                  </span>
                </div>
                
                {/* Edit Button for own posts */}
                {isMyPost && (
                  <button
                    onClick={() => handleEditPost(post)}
                    className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                    title="Edit post"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Content with HTML support */}
            <div 
              className="text-gray-700 dark:text-gray-300 mb-3 prose prose-sm dark:prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Media (Images and Videos) */}
            {post.images && post.images.length > 0 && (
              <div className={`mb-4 ${
                post.images.length === 1 
                  ? 'grid grid-cols-1' 
                  : post.images.length === 2 
                  ? 'grid grid-cols-2 gap-2' 
                  : 'grid grid-cols-2 gap-2'
              }`}>
                {post.images.map((mediaUrl, idx) => {
                  const isVideo = mediaUrl.includes('/video/') || mediaUrl.match(/\.(mp4|webm|ogg|mov)$/i)
                  
                  return (
                    <div 
                      key={idx} 
                      className={`relative overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800 ${
                        post.images.length === 3 && idx === 0 ? 'col-span-2' : ''
                      }`}
                    >
                      {isVideo ? (
                        <video 
                          src={mediaUrl}
                          controls
                          className="w-full h-full object-cover cursor-pointer"
                          style={{ 
                            aspectRatio: post.images.length === 1 ? '16/9' : '4/3',
                            maxHeight: post.images.length === 1 ? '400px' : '300px'
                          }}
                          preload="metadata"
                        />
                      ) : (
                        <img 
                          src={mediaUrl} 
                          alt={`Post media ${idx + 1}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                          style={{ 
                            aspectRatio: post.images.length === 1 ? '16/9' : '4/3',
                            maxHeight: post.images.length === 1 ? '400px' : '300px'
                          }}
                          loading="lazy"
                        />
                      )}
                    </div>
                  )
                })}
              </div>
            )}
            
            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map(tag => (
                  <Badge key={tag} variant="primary" size="sm">
                    #{tag}
                  </Badge>
                ))}
              </div>
            )}
            


            {/* Actions */}
            <div className="space-y-3 pt-3 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-6">
                <button 
                  onClick={() => handleLike(post._id)}
                  className={`flex items-center space-x-2 transition ${
                    isLiked 
                      ? 'text-red-500' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-red-500'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                  <span className="text-sm font-medium">{post.likesCount || 0}</span>
                </button>
                <button 
                  onClick={() => toggleComments(post._id)}
                  className={`flex items-center space-x-2 transition ${
                    expandedComments[post._id]
                      ? 'text-indigo-600 dark:text-indigo-400'
                      : 'text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400'
                  }`}
                >
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">{post.commentsCount || 0}</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                  <Share2 className="w-5 h-5" />
                  <span className="text-sm font-medium">Share</span>
                </button>
              </div>

              {/* Comment Section */}
              {expandedComments[post._id] && (
                <div className="pt-2">
                  <CommentSection
                    post={post}
                    onAddComment={handleAddComment}
                    isAddingComment={addingComment[post._id]}
                  />
                </div>
              )}
            </div>
          </Card>
        )
      })}
      
      {/* Load More Button */}
      {pagination.page < pagination.pages && (
        <div className="text-center py-4">
          <button
            onClick={() => dispatch(fetchPosts({ page: pagination.page + 1 }))}
            disabled={loading}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Loading...' : 'Load More Posts'}
          </button>
        </div>
      )}

      {/* Edit Post Modal */}
      <EditPostModal
        isOpen={!!editingPost}
        onClose={() => setEditingPost(null)}
        post={editingPost}
      />
    </div>
  )
}
