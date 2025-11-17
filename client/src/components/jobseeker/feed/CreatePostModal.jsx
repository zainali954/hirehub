import { useState, useEffect } from 'react'
import { X, Image as ImageIcon, Video, FileText, Hash, MapPin, BookOpen, Award, HelpCircle, ChevronDown, Globe, Users, Lock } from 'lucide-react'
import Modal from '../shared/Modal'
import Button from '../shared/Button'
import Avatar from '../shared/Avatar'
import RichTextEditor from '../shared/RichTextEditor'
import { useSelector } from 'react-redux'

export default function CreatePostModal({ isOpen, onClose }) {
  const user = useSelector(state => state.auth.user)
  const displayName = user?.fullName || user?.name || 'User'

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

  // Cleanup image previews on unmount
  useEffect(() => {
    return () => {
      imagePreview.forEach(url => URL.revokeObjectURL(url))
    }
  }, [imagePreview])

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault()
      if (!formData.tags.includes(tagInput.trim())) {
        setFormData({
          ...formData,
          tags: [...formData.tags, tagInput.trim()]
        })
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

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files)
    
    // Limit to 5 images
    if (imageFiles.length + files.length > 5) {
      alert('You can only upload up to 5 images')
      return
    }

    // Create preview URLs
    const newPreviews = files.map(file => URL.createObjectURL(file))
    setImagePreview([...imagePreview, ...newPreviews])
    setImageFiles([...imageFiles, ...files])
  }

  const handleRemoveImage = (index) => {
    // Revoke the object URL to free memory
    URL.revokeObjectURL(imagePreview[index])
    
    setImagePreview(imagePreview.filter((_, i) => i !== index))
    setImageFiles(imageFiles.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // TODO: API call to create post
      console.log('Creating post:', formData)
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Reset form and close modal
      setFormData({
        content: '',
        postType: 'update',
        tags: [],
        location: '',
        media: [],
        visibility: 'public'
      })
      
      // Clean up image previews
      imagePreview.forEach(url => URL.revokeObjectURL(url))
      setImagePreview([])
      setImageFiles([])
      
      onClose()
    } catch (error) {
      console.error('Failed to create post:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const isFormValid = formData.content.trim().length > 0

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create Post" size="lg">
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

        {/* Image Preview */}
        {imagePreview.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Selected Images ({imagePreview.length}/5)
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
                  <img
                    src={preview}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-32 object-cover rounded-xl border border-gray-200 dark:border-gray-700"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-4 h-4" />
                  </button>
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
            <label className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors cursor-pointer">
              <ImageIcon className="w-4 h-4" />
              <span className="text-sm">Photo</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageSelect}
                className="hidden"
                disabled={imageFiles.length >= 5}
              />
            </label>
            <button
              type="button"
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors"
            >
              <Video className="w-4 h-4" />
              <span className="text-sm">Video</span>
            </button>
            <button
              type="button"
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span className="text-sm">Document</span>
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {formData.content.length > 0 ? `${formData.content.length} characters` : 'Start typing...'}
          </p>
          <div className="flex gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={!isFormValid || isSubmitting}
              loading={isSubmitting}
            >
              {isSubmitting ? 'Posting...' : 'Post'}
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  )
}
