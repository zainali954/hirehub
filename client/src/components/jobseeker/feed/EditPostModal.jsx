import { useState, useEffect } from 'react'
import { X, Hash, FileText, BookOpen, Award, HelpCircle, Trash2, Image as ImageIcon, Video, Loader } from 'lucide-react'
import toast from 'react-hot-toast'
import Modal from '../shared/Modal'
import Button from '../shared/Button'
import Avatar from '../shared/Avatar'
import RichTextEditor from '../shared/RichTextEditor'
import { useSelector, useDispatch } from 'react-redux'
import { updatePost, deletePost } from '../../../slices/postsSlice'
import api from '../../../services/apiClient'

export default function EditPostModal({ isOpen, onClose, post }) {
  const dispatch = useDispatch()
  const user = useSelector(state => state.auth.user)
  const displayName = user?.fullName || user?.name || 'User'

  const [formData, setFormData] = useState({
    content: '',
    postType: 'update',
    tags: [],
    images: []
  })

  const [tagInput, setTagInput] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [imagePreview, setImagePreview] = useState([])
  const [imageFiles, setImageFiles] = useState([])
  const [uploadingMedia, setUploadingMedia] = useState(false)
  const [uploadProgress, setUploadProgress] = useState({ current: 0, total: 0 })

  const postTypes = [
    { value: 'update', label: 'Update', icon: FileText },
    { value: 'article', label: 'Article', icon: BookOpen },
    { value: 'achievement', label: 'Achievement', icon: Award },
    { value: 'question', label: 'Question', icon: HelpCircle }
  ]

  // Initialize form data when post changes
  useEffect(() => {
    if (post) {
      setFormData({
        content: post.content || '',
        postType: post.type || 'update',
        tags: post.tags || [],
        images: post.images || []
      })
    }
  }, [post])

  // Cleanup image previews on unmount
  useEffect(() => {
    return () => {
      imagePreview.forEach(preview => {
        if (preview.url && preview.isNew) {
          URL.revokeObjectURL(preview.url)
        }
      })
    }
  }, [])

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setTagInput('')
      setIsSubmitting(false)
      setIsDeleting(false)
      
      // Clean up image previews
      imagePreview.forEach(preview => {
        if (preview.url && preview.isNew) {
          URL.revokeObjectURL(preview.url)
        }
      })
      setImagePreview([])
      setImageFiles([])
      setUploadingMedia(false)
      setUploadProgress({ current: 0, total: 0 })
    }
  }, [isOpen])

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault()
      
      const newTag = tagInput.trim().toLowerCase()
      
      // Validate tag
      if (newTag.length < 2) {
        toast.error('Tags must be at least 2 characters long')
        return
      }
      
      if (newTag.length > 20) {
        toast.error('Tags cannot be longer than 20 characters')
        return
      }
      
      if (formData.tags.length >= 10) {
        toast.error('You can only add up to 10 tags')
        return
      }
      
      if (!formData.tags.includes(newTag)) {
        setFormData({
          ...formData,
          tags: [...formData.tags, newTag]
        })
        toast.success(`Tag "${newTag}" added`)
      } else {
        toast.error('This tag has already been added')
      }
      
      setTagInput('')
    }
  }

  const handleRemoveTag = (tagToRemove) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove)
    })
  }

  const handleMediaSelect = (e) => {
    const files = Array.from(e.target.files)
    
    // Validate file count (existing images + new files + current previews)
    const totalFiles = formData.images.length + imageFiles.length + files.length
    if (totalFiles > 5) {
      toast.error('You can only have up to 5 files total')
      return
    }

    // Validate file sizes and types
    const maxImageSize = 10 * 1024 * 1024 // 10MB for images
    const maxVideoSize = 100 * 1024 * 1024 // 100MB for videos
    const allowedImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
    const allowedVideoTypes = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime']
    
    for (const file of files) {
      const isImage = file.type.startsWith('image/')
      const isVideo = file.type.startsWith('video/')
      
      if (!isImage && !isVideo) {
        toast.error(`File "${file.name}" is not a supported image or video format.`)
        return
      }
      
      if (isImage) {
        if (file.size > maxImageSize) {
          toast.error(`Image "${file.name}" is too large. Maximum size is 10MB.`)
          return
        }
        if (!allowedImageTypes.includes(file.type)) {
          toast.error(`Image "${file.name}" has an unsupported format. Please use JPG, PNG, GIF, or WebP.`)
          return
        }
      }
      
      if (isVideo) {
        if (file.size > maxVideoSize) {
          toast.error(`Video "${file.name}" is too large. Maximum size is 100MB.`)
          return
        }
        if (!allowedVideoTypes.includes(file.type)) {
          toast.error(`Video "${file.name}" has an unsupported format. Please use MP4, WebM, or OGG.`)
          return
        }
      }
    }

    // Create preview URLs
    const newPreviews = files.map(file => ({
      url: URL.createObjectURL(file),
      type: file.type.startsWith('video/') ? 'video' : 'image',
      name: file.name,
      isNew: true
    }))
    
    setImagePreview([...imagePreview, ...newPreviews])
    setImageFiles([...imageFiles, ...files])
    
    toast.success(`${files.length} file${files.length > 1 ? 's' : ''} added`)
  }

  const handleRemoveExistingImage = (imageUrl) => {
    setFormData({
      ...formData,
      images: formData.images.filter(img => img !== imageUrl)
    })
  }

  const handleRemoveNewMedia = (index) => {
    // Revoke the object URL to free memory
    URL.revokeObjectURL(imagePreview[index].url)
    
    setImagePreview(imagePreview.filter((_, i) => i !== index))
    setImageFiles(imageFiles.filter((_, i) => i !== index))
  }

  // Helper function to determine if URL is video
  const isVideoUrl = (url) => {
    return url.includes('/video/upload/') || 
           url.match(/\.(mp4|webm|ogg|mov)(\?|$)/i)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate form
    if (!formData.content.trim()) {
      toast.error('Please add some content to your post')
      return
    }

    if (formData.content.length > 5000) {
      toast.error('Content is too long. Maximum 5000 characters allowed.')
      return
    }

    setIsSubmitting(true)

    let loadingToast = null

    try {
      let finalImageUrls = [...formData.images] // Start with existing images

      // Upload new media files if any
      if (imageFiles.length > 0) {
        setUploadingMedia(true)
        setUploadProgress({ current: 0, total: 100 })
        
        // Show upload starting toast
        loadingToast = toast.loading('Preparing to upload media files...')

        try {
          // Create FormData for file upload
          const uploadFormData = new FormData()
          imageFiles.forEach((file) => {
            uploadFormData.append('media', file)
          })

          // Upload to server
          const uploadResponse = await api.post('/api/v1/upload/media', uploadFormData, {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
            onUploadProgress: (progressEvent) => {
              const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total)
              setUploadProgress({ current: progress, total: 100 })
              
              // Update toast with actual progress
              if (progress < 100) {
                toast.loading(`Uploading media... ${progress}%`, { id: loadingToast })
              } else {
                toast.loading('Processing uploaded files...', { id: loadingToast })
              }
            }
          })

          if (!uploadResponse.data.ok) {
            throw new Error(uploadResponse.data.error || 'Upload failed')
          }

          // Add new uploaded URLs to existing images
          const newUploadedUrls = uploadResponse.data.files.map(file => file.url)
          finalImageUrls = [...finalImageUrls, ...newUploadedUrls]
          
          setUploadingMedia(false)
          
          // Update toast to show we're now updating the post
          toast.loading('Saving post changes...', { id: loadingToast })

        } catch (uploadError) {
          console.error('Upload error:', uploadError)
          setUploadingMedia(false)
          setIsSubmitting(false)
          
          toast.error(uploadError.response?.data?.error || uploadError.message || 'Failed to upload files', {
            id: loadingToast,
            duration: 4000
          })
          return
        }
      } else {
        // No files to upload, just show updating message
        loadingToast = toast.loading('Saving post changes...')
      }

      // Prepare update data
      const updateData = {
        type: formData.postType,
        content: formData.content.trim(),
        images: finalImageUrls,
        tags: formData.tags
      }

      // Update post via Redux
      await dispatch(updatePost({ postId: post._id, updateData })).unwrap()
      
      // Success toast
      toast.success('Post updated successfully!', {
        id: loadingToast,
        duration: 3000
      })
      
      onClose()
    } catch (error) {
      console.error('Failed to update post:', error)
      
      // Error toast
      const errorMessage = error?.message || 'Failed to update post. Please try again.'
      toast.error(errorMessage, {
        id: loadingToast,
        duration: 4000
      })
    } finally {
      setIsSubmitting(false)
      setUploadingMedia(false)
      setUploadProgress({ current: 0, total: 0 })
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
      return
    }

    setIsDeleting(true)

    // Show loading toast
    const loadingToast = toast.loading('Deleting your post...')

    try {
      // Delete post via Redux
      await dispatch(deletePost(post._id)).unwrap()
      
      // Success toast
      toast.success('Post deleted successfully!', {
        id: loadingToast,
        duration: 3000
      })
      
      onClose()
    } catch (error) {
      console.error('Failed to delete post:', error)
      
      // Error toast
      const errorMessage = error?.message || 'Failed to delete post. Please try again.'
      toast.error(errorMessage, {
        id: loadingToast,
        duration: 4000
      })
    } finally {
      setIsDeleting(false)
    }
  }

  const isFormValid = formData.content.trim().length > 0 && formData.content.length <= 5000

  if (!post) return null

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Post" size="lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* User Info */}
        <div className="flex items-center gap-3">
          <Avatar name={displayName} size="md" />
          <div className="flex-1">
            <p className="font-semibold text-gray-900 dark:text-white">{displayName}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Editing post</p>
          </div>
        </div>

        {/* Post Type Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Post Type
          </label>
          <div className="grid grid-cols-4 gap-2">
            {postTypes.map(type => {
              const Icon = type.icon
              return (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, postType: type.value })}
                  className={`p-3 rounded-xl border-2 transition-all ${
                    formData.postType === type.value
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <Icon className={`w-6 h-6 mx-auto mb-2 ${
                    formData.postType === type.value
                      ? 'text-indigo-600 dark:text-indigo-400'
                      : 'text-gray-600 dark:text-gray-400'
                  }`} />
                  <div className={`text-xs font-medium ${
                    formData.postType === type.value
                      ? 'text-indigo-600 dark:text-indigo-400'
                      : 'text-gray-900 dark:text-white'
                  }`}>
                    {type.label}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Content Editor */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Content
          </label>
          <RichTextEditor
            value={formData.content}
            onChange={(content) => setFormData({ ...formData, content })}
            placeholder="Share your thoughts, achievements, or ask a question..."
            minHeight="200px"
          />
        </div>

        {/* Existing Images/Videos */}
        {formData.images.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Current Media ({formData.images.length})
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {formData.images.map((imageUrl, index) => (
                <div key={index} className="relative group rounded-lg overflow-hidden border-2 border-gray-200 dark:border-gray-700">
                  {isVideoUrl(imageUrl) ? (
                    <video
                      src={imageUrl}
                      className="w-full h-32 object-cover"
                      controls={false}
                    />
                  ) : (
                    <img
                      src={imageUrl}
                      alt={`Media ${index + 1}`}
                      className="w-full h-32 object-cover"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemoveExistingImage(imageUrl)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Remove this media"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/60 text-white text-xs rounded">
                    {isVideoUrl(imageUrl) ? 'Video' : 'Image'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* New Media Previews */}
        {imagePreview.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              New Media to Upload ({imagePreview.length})
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {imagePreview.map((preview, index) => (
                <div key={index} className="relative group rounded-lg overflow-hidden border-2 border-indigo-200 dark:border-indigo-700">
                  {preview.type === 'video' ? (
                    <video
                      src={preview.url}
                      className="w-full h-32 object-cover"
                      controls={false}
                    />
                  ) : (
                    <img
                      src={preview.url}
                      alt={preview.name}
                      className="w-full h-32 object-cover"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemoveNewMedia(index)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Remove this media"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/60 text-white text-xs rounded">
                    {preview.type === 'video' ? 'Video' : 'Image'} (New)
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add Media Button */}
        {(formData.images.length + imagePreview.length) < 5 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Add Media (Images/Videos)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="file"
                id="media-upload"
                accept="image/jpeg,image/jpg,image/png,image/gif,image/webp,video/mp4,video/webm,video/ogg,video/quicktime"
                multiple
                onChange={handleMediaSelect}
                className="hidden"
              />
              <label
                htmlFor="media-upload"
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg cursor-pointer transition-colors"
              >
                <ImageIcon className="w-5 h-5" />
                <Video className="w-5 h-5" />
                <span className="text-sm font-medium">Choose Files</span>
              </label>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {5 - (formData.images.length + imagePreview.length)} slot{5 - (formData.images.length + imagePreview.length) !== 1 ? 's' : ''} remaining (Max 5 total)
              </p>
            </div>
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              Images: JPG, PNG, GIF, WebP (max 10MB) • Videos: MP4, WebM, OGG (max 100MB)
            </p>
          </div>
        )}

        {/* Upload Progress */}
        {uploadingMedia && (
          <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800">
            <div className="flex items-center gap-3">
              <Loader className="w-5 h-5 text-indigo-600 dark:text-indigo-400 animate-spin flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-indigo-900 dark:text-indigo-100">
                  {uploadProgress.current === 0 && 'Preparing upload...'}
                  {uploadProgress.current > 0 && uploadProgress.current < 100 && 'Uploading media files...'}
                  {uploadProgress.current === 100 && 'Processing files...'}
                </p>
                <div className="mt-2 w-full bg-indigo-200 dark:bg-indigo-800 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-indigo-600 dark:bg-indigo-400 h-2 rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${uploadProgress.current}%` }}
                  />
                </div>
                <p className="mt-1 text-xs text-indigo-700 dark:text-indigo-300">
                  {uploadProgress.current < 100 
                    ? `${uploadProgress.current}% uploaded` 
                    : 'Finalizing upload...'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Tags (Press Enter to add)
          </label>
          <div className="space-y-2">
            <div className="relative">
              <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
                placeholder="Add tags (e.g., career, hiring, remote)"
                className="w-full h-10 pl-10 pr-4 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-all"
              />
            </div>
            {formData.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.tags.map(tag => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm"
                  >
                    #{tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="hover:text-indigo-900 dark:hover:text-indigo-100"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="danger"
              onClick={handleDelete}
              disabled={isSubmitting || isDeleting || uploadingMedia}
              loading={isDeleting}
            >
              <div className="flex items-center justify-center gap-2">
                {!isDeleting && <Trash2 className="w-4 h-4" />}
                <span>{isDeleting ? 'Deleting...' : 'Delete'}</span>
              </div>
            </Button>
            
            <div className="flex flex-col gap-1">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {formData.content.length}/5000 characters
              </p>
              {formData.content.length > 5000 && (
                <p className="text-xs text-red-500">
                  Content is too long. Maximum 5000 characters allowed.
                </p>
              )}
            </div>
          </div>
          
          <div className="flex gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={isSubmitting || isDeleting || uploadingMedia}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={!isFormValid || isSubmitting || isDeleting || uploadingMedia}
              loading={isSubmitting || uploadingMedia}
            >
              {uploadingMedia && 'Uploading...'}
              {!uploadingMedia && isSubmitting && 'Saving...'}
              {!uploadingMedia && !isSubmitting && 'Update Post'}
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  )
}