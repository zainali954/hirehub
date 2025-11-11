export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-900/70">
      <div className="container mx-auto px-4 py-10 grid gap-8 md:grid-cols-4 text-sm text-gray-700 dark:text-gray-300">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="h-8 w-8 rounded bg-gradient-to-br from-indigo-500 to-fuchsia-500" />
            <span className="font-semibold text-lg text-gray-900 dark:text-gray-100">HireHub</span>
          </div>
          <p className="text-gray-600 dark:text-gray-400">Connecting exceptional talent with ambitious teams.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Product</h4>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li><a href="#features">Features</a></li>
            <li><a href="#how">How it works</a></li>
            <li><a href="#seekers">For seekers</a></li>
            <li><a href="#companies">For companies</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li><a href="#">About</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Resources</h4>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li><a href="#">Help center</a></li>
            <li><a href="#">Guides</a></li>
            <li><a href="#">Status</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 py-4 text-xs text-gray-500 dark:text-gray-400 flex items-center justify-between">
          <span>© {new Date().getFullYear()} HireHub. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}


