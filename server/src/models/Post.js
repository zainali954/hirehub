import mongoose from 'mongoose'

const postSchema = new mongoose.Schema({
  author: {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    role: { type: String, required: true },
    avatar: { type: String }
  },
  type: { 
    type: String, 
    required: true, 
    enum: ['update', 'article', 'achievement', 'question'],
    default: 'update'
  },
  content: { type: String, required: true },
  images: [{ type: String }],
  tags: [{ type: String }],
  likes: [{ 
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
  }],
  comments: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    userName: { type: String, required: true },
    userAvatar: { type: String },
    content: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true })

// Indexes for performance
postSchema.index({ 'author.userId': 1 })
postSchema.index({ createdAt: -1 })
postSchema.index({ tags: 1 })

export const Post = mongoose.model('Post', postSchema)
