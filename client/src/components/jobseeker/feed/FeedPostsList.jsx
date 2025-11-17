import { Heart, MessageCircle, Share2, FileText, BookOpen, Award, HelpCircle } from 'lucide-react'
import { useState } from 'react'
import Card from '../shared/Card'
import Avatar from '../shared/Avatar'
import Badge from '../shared/Badge'

const mockPosts = [
  {
    id: 1,
    type: 'update',
    author: { name: 'Sarah Johnson', role: 'Senior Recruiter at TechCorp', avatar: 'SJ' },
    content: 'Excited to announce we\'re hiring 5 new Software Engineers! Remote positions available. Looking for talented developers who are passionate about building scalable applications.',
    images: ['https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop'],
    tags: ['career', 'remotejobs', 'hiring'],
    likes: 42,
    comments: 8,
    timestamp: '2h ago'
  },
  {
    id: 2,
    type: 'article',
    author: { name: 'Mike Chen', role: 'Product Manager', avatar: 'MC' },
    content: '<h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 0.5rem;">5 Tips That Helped Me Land My Dream Job</h3><p style="margin-bottom: 0.5rem;">After months of searching, I finally landed my dream role! Here\'s what worked for me:</p><ol style="padding-left: 2rem; list-style-type: decimal;"><li>Tailored my resume for each application</li><li>Built a strong online presence</li><li>Networked consistently</li><li>Practiced technical interviews daily</li><li>Followed up after every interview</li></ol><p style="margin-top: 0.5rem;">Remember, persistence is key! Keep pushing forward.</p>',
    tags: ['career', 'jobsearch', 'tips'],
    likes: 128,
    comments: 24,
    timestamp: '5h ago'
  },
  {
    id: 3,
    type: 'achievement',
    author: { name: 'Emily Rodriguez', role: 'Full Stack Developer', avatar: 'ER' },
    content: '🎉 Thrilled to share that I just completed my AWS Solutions Architect certification! This journey taught me so much about cloud architecture and scalability. Huge thanks to my mentors and the amazing community for the support!',
    images: [
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&h=600&fit=crop'
    ],
    tags: ['achievement', 'aws', 'certification'],
    likes: 89,
    comments: 15,
    timestamp: '1d ago'
  },
  {
    id: 4,
    type: 'question',
    author: { name: 'David Kim', role: 'Junior Developer', avatar: 'DK' },
    content: 'Quick question for the community: What\'s your preferred tech stack for building modern web applications in 2025? I\'m currently learning React but wondering if I should also focus on Next.js or stick with the fundamentals first. Any advice would be appreciated!',
    tags: ['question', 'webdev', 'react'],
    likes: 23,
    comments: 31,
    timestamp: '3h ago'
  },
  {
    id: 5,
    type: 'update',
    author: { name: 'Alex Thompson', role: 'Tech Lead at StartupCo', avatar: 'AT' },
    content: 'Here\'s a code snippet I use for handling async errors in React:<pre class="code-block">const fetchData = async () => {\n  try {\n    const response = await api.get(\'/data\')\n    setData(response.data)\n  } catch (error) {\n    console.error(\'Error:\', error)\n    showToast(\'Failed to load data\')\n  }\n}</pre>Simple but effective! What\'s your approach?',
    tags: ['coding', 'react', 'javascript'],
    likes: 67,
    comments: 12,
    timestamp: '6h ago'
  },
  {
    id: 6,
    type: 'update',
    author: { name: 'Jessica Martinez', role: 'UX Designer', avatar: 'JM' },
    content: 'Just wrapped up an amazing design sprint with the team! Here are some highlights from our brainstorming session. The energy and creativity in the room were incredible! 🎨✨',
    images: [
      'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop'
    ],
    tags: ['design', 'teamwork', 'creativity'],
    likes: 156,
    comments: 22,
    timestamp: '4h ago'
  }
]

const postTypeConfig = {
  update: { icon: FileText, label: 'Update', color: 'text-gray-600 dark:text-gray-400' },
  article: { icon: BookOpen, label: 'Article', color: 'text-indigo-600 dark:text-indigo-400' },
  achievement: { icon: Award, label: 'Achievement', color: 'text-amber-600 dark:text-amber-400' },
  question: { icon: HelpCircle, label: 'Question', color: 'text-green-600 dark:text-green-400' }
}

export default function FeedPostsList() {
  const [posts] = useState(mockPosts)

  return (
    <div className="space-y-4">
      {posts.map(post => {
        const PostTypeIcon = postTypeConfig[post.type].icon
        
        return (
          <Card key={post.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-3">
                <Avatar name={post.author.avatar} size="md" />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white">{post.author.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{post.author.role}</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500">{post.timestamp}</p>
                </div>
              </div>
              
              {/* Post Type Badge - Right Side */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                <PostTypeIcon className={`w-4 h-4 ${postTypeConfig[post.type].color}`} />
                <span className={`text-xs font-medium ${postTypeConfig[post.type].color}`}>
                  {postTypeConfig[post.type].label}
                </span>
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
            <div className="flex items-center space-x-6 pt-3 border-t border-gray-200 dark:border-gray-700">
              <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-red-500 transition">
                <Heart className="w-5 h-5" />
                <span className="text-sm">{post.likes}</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                <MessageCircle className="w-5 h-5" />
                <span className="text-sm">{post.comments}</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                <Share2 className="w-5 h-5" />
                <span className="text-sm">Share</span>
              </button>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
