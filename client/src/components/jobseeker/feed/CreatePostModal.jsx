import { useState, useEffect } from 'react'
import { X, Image as ImageIcon, Video, FileText, Hash, MapPin, BookOpen, Award, HelpCircle, ChevronDown, Globe, Users, Lock, Upload, Loader } from 'lucide-react'
import toast from 'react-hot-toast'
import Modal from '../shared/Modal'
import Button from '../shared/Button'
import Avatar from '../shared/Avatar'
import RichTextEditor from '../shared/RichTextEditor'
import { useSelector, useDispatch } from 'react-redux'
import { createPost } from '../../../slices/postsSlice'
import api from '../../../services/apiClient'

export default function CreatePostModal({ isOpen, onClose }) {
  const dispatch = useDispatch()
  const user = useSelector(state => state.auth.user)
  const displayName = user?.fullName || user?.name || 'User'

  const handleClose = () => {
    // Check if there's unsaved content
    const hasContent = formData.content.trim().length > 0 || 
                      formData.tags.length > 0 || 
                      imageFiles.length > 0

    if (hasContent && !isSubmitting) {
      if (window.confirm('You have unsaved changes. Are you sure you want to close?')) {
        onClose()
      }
    } else {
      onClose()
    }
  }

  const [formData, setFormData] = useState({
    content: '',
    postType: 'update', // update, article, achievement, question
    tags: [],
    location: '',
    media: [],
    visibility: 'public' // public, connections, private
  })

  const [tagInput, setTagInput] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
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

  const visibilityOptions = [
    { value: 'public', label: 'Public', description: 'Anyone can see', icon: Globe },
    { value: 'connections', label: 'Connections', description: 'Only your connections', icon: Users },
    { value: 'private', label: 'Private', description: 'Only you', icon: Lock }
  ]

  const [showVisibilityDropdown, setShowVisibilityDropdown] = useState(false)

  // Form validation - moved here to be available for useEffect
  const isFormValid = formData.content.trim().length > 0 && formData.content.length <= 5000

  // Cleanup image previews on unmount
  useEffect(() => {
    return () => {
      imagePreview.forEach(url => {
        if (url) URL.revokeObjectURL(url)
      })
    }
  }, [])

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setFormData({
        content: '',
        postType: 'update',
        tags: [],
        location: '',
        media: [],
        visibility: 'public'
      })
      setTagInput('')
      setIsSubmitting(false)
      
      // Clean up image previews
      imagePreview.forEach(url => {
        if (url) URL.revokeObjectURL(url)
      })
      setImagePreview([])
      setImageFiles([])
    }
  }, [isOpen])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return

      // Ctrl/Cmd + Enter to submit
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && isFormValid && !isSubmitting) {
        e.preventDefault()
        handleSubmit(e)
      }

      // Escape to close (with confirmation if there's content)
      if (e.key === 'Escape') {
        e.preventDefault()
        handleClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, isFormValid, isSubmitting, formData])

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
    
    // Validate file count
    if (imageFiles.length + files.length > 5) {
      toast.error('You can only upload up to 5 files')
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
      name: file.name
    }))
    
    setImagePreview([...imagePreview, ...newPreviews])
    setImageFiles([...imageFiles, ...files])
    
    toast.success(`${files.length} file${files.length > 1 ? 's' : ''} added`)
  }

  const handleRemoveMedia = (index) => {
    // Revoke the object URL to free memory
    URL.revokeObjectURL(imagePreview[index].url)
    
    setImagePreview(imagePreview.filter((_, i) => i !== index))
    setImageFiles(imageFiles.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate form
    if (!formData.content.trim()) {
      toast.error('Please add some content to your post')
      return
    }

    setIsSubmitting(true)

    // Show loading toast
    const loadingToast = toast.loading('Creating your post...')

    try {
      let uploadedMediaUrls = []

      // Upload media files to server if any
      if (imageFiles.length > 0) {
        setUploadingMedia(true)
        toast.loading('Uploading media files...', { id: loadingToast })

        try {
          // Create FormData for file upload
          const formData = new FormData()
          imageFiles.forEach((file, index) => {
            formData.append('media', file)
          })

          // Upload to server
          const uploadResponse = await api.post('/api/v1/upload/media', formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
            onUploadProgress: (progressEvent) => {
              const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total)
              setUploadProgress({ current: progress, total: 100 })
              toast.loading(`Uploading files... ${progress}%`, { id: loadingToast })
            }
          })

          if (!uploadResponse.data.ok) {
            throw new Error(uploadResponse.data.error || 'Upload failed')
          }

          uploadedMediaUrls = uploadResponse.data.files.map(file => file.url)
          setUploadingMedia(false)
          toast.loading('Creating your post...', { id: loadingToast })

        } catch (uploadError) {
          console.error('Upload error:', uploadError)
          toast.error(uploadError.response?.data?.error || uploadError.message || 'Failed to upload files', {
            id: loadingToast,
            duration: 4000
          })
          return
        }
      }

      // Prepare post data
      const postData = {
        type: formData.postType,
        content: formData.content.trim(),
        tags: formData.tags,
        images: uploadedMediaUrls,
        authorRole: user?.role || 'Professional',
        authorAvatar: user?.fullName?.split(' ').map(n => n[0]).join('') || 'U'
      }

      // Create post via Redux
      await dispatch(createPost(postData)).unwrap()
      
      // Success toast
      toast.success('Post created successfully!', {
        id: loadingToast,
        duration: 3000
      })
      
      // Reset form and close modal
      setFormData({
        content: '',
        postType: 'update',
        tags: [],
        location: '',
        media: [],
        visibility: 'public'
      })
      setTagInput('')
      
      // Clean up image previews
      imagePreview.forEach(preview => URL.revokeObjectURL(preview.url))
      setImagePreview([])
      setImageFiles([])
      setUploadProgress({ current: 0, total: 0 })
      
      onClose()
    } catch (error) {
      console.error('Failed to create post:', error)
      
      // Error toast
      const errorMessage = error?.message || 'Failed to create post. Please try again.'
      toast.error(errorMessage, {
        id: loadingToast,
        duration: 4000
      })
    } finally {
      setIsSubmitting(false)
      setUploadingMedia(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create Post" size="lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* User Info */}
        <div className="flex items-center gap-3">
          <Avatar name={displayName} size="md" />
          <div className="flex-1">
            <p className="font-semibold text-gray-900 dark:text-white">{displayName}</p>
            
            {/* Custom Visibility Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowVisibilityDropdown(!showVisibilityDropdown)}
                className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                {(() => {
                  const selected = visibilityOptions.find(opt => opt.value === formData.visibility)
                  const Icon = selected?.icon
                  return (
                    <>
                      {Icon && <Icon className="w-3 h-3" />}
                      <span>{selected?.label}</span>
                      <ChevronDown className="w-3 h-3" />
                    </>
                  )
                })()}
              </button>

              {showVisibilityDropdown && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setShowVisibilityDropdown(false)}
                  />
                  <div className="absolute left-0 top-full mt-1 w-64 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl z-20 py-1">
                    {visibilityOptions.map(option => {
                      const Icon = option.icon
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => {
                            setFormData({ ...formData, visibility: option.value })
                            setShowVisibilityDropdown(false)
                          }}
                          className={`w-full flex items-start gap-3 px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                            formData.visibility === option.value ? 'bg-indigo-50 dark:bg-indigo-900/20' : ''
                          }`}
                        >
                          <Icon className={`w-5 h-5 mt-0.5 ${
                            formData.visibility === option.value 
                              ? 'text-indigo-600 dark:text-indigo-400' 
                              : 'text-gray-400'
                          }`} />
                          <div className="text-left">
                            <p className={`text-sm font-medium ${
                              formData.visibility === option.value
                                ? 'text-indigo-600 dark:text-indigo-400'
                                : 'text-gray-900 dark:text-white'
                            }`}>
                              {option.label}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {option.description}
                            </p>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </>
              )}
            </div>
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
            What's on your mind?
          </label>
          <RichTextEditor
            value={formData.content}
            onChange={(content) => setFormData({ ...formData, content })}
            placeholder="Share your thoughts, achievements, or ask a question..."
            minHeight="200px"
          />
        </div>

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

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Location (Optional)
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="Add location"
              className="w-full h-10 pl-10 pr-4 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-all"
            />
          </div>
        </div>

        {/* Media Preview */}
        {imagePreview.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Selected Media ({imagePreview.length}/5)
              {uploadingMedia && (
                <span className="ml-2 text-indigo-600 dark:text-indigo-400">
                  Uploading {uploadProgress.current}/{uploadProgress.total}...
                </span>
              )}
            </label>
            <div className={`grid gap-2 ${
              imagePreview.length === 1 
                ? 'grid-cols-1' 
                : imagePreview.length === 2 
                ? 'grid-cols-2' 
                : 'grid-cols-3'
            }`}>
              {imagePreview.map((preview, index) => (
                <div key={index} className="relative group">
                  {preview.type === 'video' ? (
                    <div className="relative">
                      <video
                        src={preview.url}
                        className="w-full h-32 object-cover rounded-xl border border-gray-200 dark:border-gray-700"
                        muted
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 rounded-xl">
                        <Video className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute bottom-2 left-2 px-2 py-1 bg-black bg-opacity-70 text-white text-xs rounded">
                        Video
                      </div>
                    </div>
                  ) : (
                    <img
                      src={preview.url}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-32 object-cover rounded-xl border border-gray-200 dark:border-gray-700"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemoveMedia(index)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    disabled={uploadingMedia}
                  >
                    <X className="w-4 h-4" />
                  </button>
                  {uploadingMedia && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-xl">
                      <Loader className="w-6 h-6 text-white animate-spin" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Media Attachments */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Add to your post
          </label>
          <div className="flex gap-2">
            <label className={`flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors cursor-pointer ${
              imageFiles.length >= 5 || uploadingMedia ? 'opacity-50 cursor-not-allowed' : ''
            }`}>
              <ImageIcon className="w-4 h-4" />
              <span className="text-sm">Photo</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleMediaSelect}
                className="hidden"
                disabled={imageFiles.length >= 5 || uploadingMedia}
              />
            </label>
            <label className={`flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors cursor-pointer ${
              imageFiles.length >= 5 || uploadingMedia ? 'opacity-50 cursor-not-allowed' : ''
            }`}>
              <Video className="w-4 h-4" />
              <span className="text-sm">Video</span>
              <input
                type="file"
                accept="video/*"
                onChange={handleMediaSelect}
                className="hidden"
                disabled={imageFiles.length >= 5 || uploadingMedia}
              />
            </label>
            <button
              type="button"
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors opacity-50 cursor-not-allowed"
              disabled
              title="Document upload coming soon"
            >
              <FileText className="w-4 h-4" />
              <span className="text-sm">Document</span>
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col gap-1">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {formData.content.length > 0 ? `${formData.content.length} characters` : 'Start typing...'}
            </p>
            {formData.content.length > 5000 && (
              <p className="text-xs text-red-500">
                Content is too long. Maximum 5000 characters allowed.
              </p>
            )}
            {formData.tags.length > 0 && (
              <p className="text-xs text-gray-400">
                {formData.tags.length}/10 tags added
              </p>
            )}
            <p className="text-xs text-gray-400">
              Press Ctrl+Enter to post, Esc to close
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={!isFormValid || isSubmitting || uploadingMedia || formData.content.length > 5000}
              loading={isSubmitting || uploadingMedia}
            >
              {uploadingMedia 
                ? `Uploading... ${uploadProgress.current}/${uploadProgress.total}` 
                : isSubmitting 
                ? 'Creating Post...' 
                : 'Create Post'
              }
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  )
}
