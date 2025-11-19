import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Heart, MessageCircle, Share2, FileText, BookOpen, Award, HelpCircle, Edit2, Plus } from 'lucide-react'
import { fetchPosts, likePost, addComment } from '../../../slices/postsSlice'
import Card from '../shared/Card'
import Avatar from '../shared/Avatar'
import Badge from '../shared/Badge'
import ApplicationLoader from '../shared/ApplicationLoader'
import EditPostModal from '../feed/EditPostModal'
import CreatePostModal from '../feed/CreatePostModal'
import CommentSection from '../feed/CommentSection'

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

export default function ProfilePostsSection() {
  const dispatch = useDispatch()
  const { posts, loading, error } = useSelector(state => state.posts)
  const { user } = useSelector(state => state.auth)
  const [editingPost, setEditingPost] = useState(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [expandedComments, setExpandedComments] = useState({})
  const [addingComment, setAddingComment] = useState({})

  // Filter posts to show only user's posts
  const userPosts = posts.filter(post => user && post.author.userId === user._id)

  useEffect(() => {
    // Fetch posts with user filter
    if (user) {
      dispatch(fetchPosts({ userId: user._id }))
    }
  }, [dispatch, user])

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

  if (loading && userPosts.length === 0) {
    return (
      <Card className="p-6">
        <div className="flex justify-center py-8">
          <ApplicationLoader />
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">My Posts</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {userPosts.length} {userPosts.length === 1 ? 'post' : 'posts'}
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create Post
        </button>
      </div>

      {error && (
        <div className="text-center py-4 mb-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
          <p className="text-red-600 dark:text-red-400">Error loading posts: {error}</p>
        </div>
      )}

      {userPosts.length === 0 && !loading ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
            <FileText className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No posts yet</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Share your thoughts, achievements, or ask questions to get started.
          </p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Create Your First Post
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {userPosts.map(post => {
            const PostTypeIcon = postTypeConfig[post.type].icon
            const isLiked = post.isLiked || false
            
            return (
              <div key={post._id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-3">
                    <Avatar name={post.author.avatar} size="md" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{post.author.name}</h3>
                        <span className="px-2 py-0.5 text-xs font-medium bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full">
                          You
                        </span>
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
                    
                    {/* Edit Button */}
                    <button
                      onClick={() => handleEditPost(post)}
                      className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                      title="Edit post"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Content with HTML support */}
                <div 
                  className="text-gray-700 dark:text-gray-300 mb-3 prose prose-sm dark:prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Images */}
                {post.images && post.images.length > 0 && (
                  <div className={`mb-4 ${
                    post.images.length === 1 
                      ? 'grid grid-cols-1' 
                      : post.images.length === 2 
                      ? 'grid grid-cols-2 gap-2' 
                      : 'grid grid-cols-2 gap-2'
                  }`}>
                    {post.images.map((image, idx) => (
                      <div 
                        key={idx} 
                        className={`relative overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800 ${
                          post.images.length === 3 && idx === 0 ? 'col-span-2' : ''
                        }`}
                      >
                        <img 
                          src={image} 
                          alt={`Post image ${idx + 1}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                          style={{ 
                            aspectRatio: post.images.length === 1 ? '16/9' : '4/3',
                            maxHeight: post.images.length === 1 ? '400px' : '300px'
                          }}
                          loading="lazy"
                        />
                      </div>
                    ))}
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
                      <span className="text-sm">{post.likesCount || 0}</span>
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
              </div>
            )
          })}
        </div>
      )}

      {/* Modals */}
      <EditPostModal
        isOpen={!!editingPost}
        onClose={() => setEditingPost(null)}
        post={editingPost}
      />
      
      <CreatePostModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />
    </Card>
  )
}