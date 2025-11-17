import { Edit, MapPin, Mail, Phone } from 'lucide-react'
import Card from '../shared/Card'
import Badge from '../shared/Badge'
import Button from '../shared/Button'

export default function ProfileHeader() {
  return (
    <Card hover={false} className="overflow-hidden">
      {/* Banner */}
      <div className="h-32 bg-gradient-to-r from-indigo-600 to-indigo-800 dark:from-indigo-500 dark:to-indigo-700"></div>
      
      {/* Profile Info */}
      <div className="px-6 pb-6">
        <div className="flex items-end justify-between -mt-16 mb-4">
          <div className="relative">
            <div className="w-32 h-32 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-xl border-4 border-white dark:border-gray-800 flex items-center justify-center">
              <span className="text-white text-4xl font-bold">AK</span>
            </div>
            <button className="absolute bottom-0 right-0 p-2 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white rounded-full transition shadow-lg">
              <Edit className="w-4 h-4" />
            </button>
          </div>
          <Button variant="secondary">
            Edit Profile
          </Button>
        </div>

        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Ali Khan</h1>
            <Badge variant="success" size="md">
              Open to work
            </Badge>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-400">Senior Full Stack Developer</p>
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400 mt-3">
            <span className="flex items-center"><MapPin className="w-4 h-4 mr-1" />San Francisco, CA</span>
            <span className="flex items-center"><Mail className="w-4 h-4 mr-1" />ali@example.com</span>
            <span className="flex items-center"><Phone className="w-4 h-4 mr-1" />+1 234 567 8900</span>
          </div>
        </div>
      </div>
    </Card>
  )
}
