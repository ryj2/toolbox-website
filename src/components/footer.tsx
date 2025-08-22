import { Github, Mail, Heart } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 网站信息 */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
                <span className="text-blue-900 font-bold text-sm">T</span>
              </div>
              <h3 className="text-lg font-semibold">全能工具箱</h3>
            </div>
            <p className="text-blue-200 text-sm">
              提供各种实用在线工具，让您的工作和生活更加便捷高效。
            </p>
          </div>

          {/* 链接区域 */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">快速链接</h4>
            <ul className="space-y-2 text-blue-200">
              <li><a href="#" className="hover:text-white transition-colors">首页</a></li>
              <li><a href="#" className="hover:text-white transition-colors">所有工具</a></li>
              <li><a href="#" className="hover:text-white transition-colors">热门工具</a></li>
              <li><a href="#" className="hover:text-white transition-colors">使用帮助</a></li>
            </ul>
          </div>

          {/* 联系信息 */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">联系我们</h4>
            <div className="flex items-center space-x-2 text-blue-200">
              <Mail className="w-4 h-4" />
              <span>contact@toolbox.com</span>
            </div>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

          {/* 底部版权信息 */}
          <div className="border-t border-blue-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
            <p className="text-blue-300 text-sm">
              © 2024 全能工具箱. 保留所有权利.
            </p>
            <div className="flex flex-col items-center md:items-end space-y-2">
              <p className="text-blue-300 text-sm flex items-center">
                Made with <Heart className="w-4 h-4 mx-1 text-red-400" /> for you
              </p>
              <a href="https://www.netlify.com" className="text-blue-300 text-sm hover:text-white transition-colors">
                本网站由 Netlify 提供支持
              </a>
              <a href="https://www.netlify.com">
                <img src="https://www.netlify.com/assets/badges/netlify-badge-color-accent.svg" alt="Deploys by Netlify" className="h-6" />
              </a>
            </div>
          </div>
      </div>
    </footer>
  )
}