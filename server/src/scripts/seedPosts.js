import mongoose from 'mongoose'
import { Post } from '../models/Post.js'
import { User } from '../models/User.js'
import dotenv from 'dotenv'

dotenv.config()

const seedPosts = [
  {
    type: 'update',
    content: 'Excited to announce we\'re hiring 5 new Software Engineers! Remote positions available. Looking for talented developers who are passionate about building scalable applications.',
    images: ['https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop'],
    tags: ['career', 'remotejobs', 'hiring'],
    authorName: 'Sarah Johnson',
    authorRole: 'Senior Recruiter at TechCorp',
    authorAvatar: 'SJ'
  },
  {
    type: 'article',
    content: '<h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 0.5rem;">5 Tips That Helped Me Land My Dream Job</h3><p style="margin-bottom: 0.5rem;">After months of searching, I finally landed my dream role! Here\'s what worked for me:</p><ol style="padding-left: 2rem; list-style-type: decimal;"><li>Tailored my resume for each application</li><li>Built a strong online presence</li><li>Networked consistently</li><li>Practiced technical interviews daily</li><li>Followed up after every interview</li></ol><p style="margin-top: 0.5rem;">Remember, persistence is key! Keep pushing forward.</p>',
    tags: ['career', 'jobsearch', 'tips'],
    authorName: 'Mike Chen',
    authorRole: 'Product Manager',
    authorAvatar: 'MC'
  },
  {
    type: 'achievement',
    content: '🎉 Thrilled to share that I just completed my AWS Solutions Architect certification! This journey taught me so much about cloud architecture and scalability. Huge thanks to my mentors and the amazing community for the support!',
    images: [
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&h=600&fit=crop'
    ],
    tags: ['achievement', 'aws', 'certification'],
    authorName: 'Emily Rodriguez',
    authorRole: 'Full Stack Developer',
    authorAvatar: 'ER'
  },
  {
    type: 'question',
    content: 'Quick question for the community: What\'s your preferred tech stack for building modern web applications in 2025? I\'m currently learning React but wondering if I should also focus on Next.js or stick with the fundamentals first. Any advice would be appreciated!',
    tags: ['question', 'webdev', 'react'],
    authorName: 'David Kim',
    authorRole: 'Junior Developer',
    authorAvatar: 'DK'
  },
  {
    type: 'update',
    content: 'Here\'s a code snippet I use for handling async errors in React:<pre class="code-block">const fetchData = async () => {\n  try {\n    const response = await api.get(\'/data\')\n    setData(response.data)\n  } catch (error) {\n    console.error(\'Error:\', error)\n    showToast(\'Failed to load data\')\n  }\n}</pre>Simple but effective! What\'s your approach?',
    tags: ['coding', 'react', 'javascript'],
    authorName: 'Alex Thompson',
    authorRole: 'Tech Lead at StartupCo',
    authorAvatar: 'AT'
  },
  {
    type: 'update',
    content: 'Just wrapped up an amazing design sprint with the team! Here are some highlights from our brainstorming session. The energy and creativity in the room were incredible! 🎨✨',
    images: [
      'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop'
    ],
    tags: ['design', 'teamwork', 'creativity'],
    authorName: 'Jessica Martinez',
    authorRole: 'UX Designer',
    authorAvatar: 'JM'
  }
]

async function createSeedPosts() {
  try {
    // Connect to MongoDB
    const mongoUri = process.env.MONGODB_URI.replace('/HireHub?', '/hirehub?')
    await mongoose.connect(mongoUri)
    console.log('Connected to MongoDB')

    // Clear existing posts
    await Post.deleteMany({})
    console.log('Cleared existing posts')

    // Find or create seed users
    const createdPosts = []
    
    for (const seedPost of seedPosts) {
      // Create a dummy user for each post author
      let user = await User.findOne({ fullName: seedPost.authorName })
      
      if (!user) {
        user = new User({
          fullName: seedPost.authorName,
          email: `${seedPost.authorName.toLowerCase().replace(/\s+/g, '.')}@example.com`,
          passwordHash: 'hashedpassword123', // This would be properly hashed in real scenario
          role: 'jobseeker',
          isVerified: true
        })
        await user.save()
        console.log(`Created user: ${user.fullName}`)
      }

      // Create the post
      const post = new Post({
        author: {
          userId: user._id,
          name: seedPost.authorName,
          role: seedPost.authorRole,
          avatar: seedPost.authorAvatar
        },
        type: seedPost.type,
        content: seedPost.content,
        images: seedPost.images || [],
        tags: seedPost.tags || [],
        likes: [],
        comments: []
      })

      // Add some random likes and comments
      const likeCount = Math.floor(Math.random() * 150) + 10
      const commentCount = Math.floor(Math.random() * 30) + 2

      // Add likes (using the same user for simplicity in seed data)
      for (let i = 0; i < likeCount; i++) {
        post.likes.push({ userId: user._id })
      }

      // Add comments
      const sampleComments = [
        'Great post! Thanks for sharing.',
        'This is really helpful, appreciate it!',
        'Congratulations! Well deserved.',
        'Thanks for the insights.',
        'Love this! Keep it up.',
        'Very inspiring, thank you.',
        'Excellent work!',
        'This resonates with me a lot.',
        'Amazing achievement!',
        'Thanks for the valuable tips.'
      ]

      for (let i = 0; i < Math.min(commentCount, sampleComments.length); i++) {
        post.comments.push({
          userId: user._id,
          userName: user.fullName,
          userAvatar: seedPost.authorAvatar,
          content: sampleComments[i]
        })
      }

      await post.save()
      createdPosts.push(post)
      console.log(`Created post by ${seedPost.authorName}: ${seedPost.type}`)
    }

    console.log(`\n✅ Successfully created ${createdPosts.length} seed posts!`)
    console.log('Posts created with realistic engagement data (likes and comments)')
    
  } catch (error) {
    console.error('❌ Error seeding posts:', error)
  } finally {
    await mongoose.disconnect()
    console.log('Disconnected from MongoDB')
  }
}

// Run the seed function
createSeedPosts()