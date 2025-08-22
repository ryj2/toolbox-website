import { Clock, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import ToolCategoryCard from "@/components/tool-category-card"
import { toolCategories } from "@/data/tool-categories"

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* 欢迎区域 */}
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          发现实用工具，提升工作效率
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          全能工具箱为您提供各种在线实用工具，涵盖文本处理、图片编辑、计算工具等多个领域，让您的工作更加便捷高效。
        </p>
        <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
          开始使用
        </Button>
      </section>

      {/* 工具分类区块 */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">工具分类</h2>
          <Button variant="outline" className="text-blue-600 border-blue-600">
            查看所有分类
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {toolCategories.map((category) => (
            <ToolCategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* 热门工具区块 */}
      <section className="mb-12">
        <div className="flex items-center space-x-2 mb-6">
          <TrendingUp className="w-6 h-6 text-orange-500" />
          <h2 className="text-2xl font-bold text-gray-900">热门工具</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((item) => (
            <Card key={item} className="group cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 font-bold">T{item}</span>
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-lg mb-2">工具名称 {item}</CardTitle>
                <p className="text-gray-600 text-sm">简洁的工具描述文字</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm text-gray-500">1.2k 使用</span>
                  <span className="text-sm text-yellow-500">★ 4.8</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 最近使用区块 */}
      <section>
        <div className="flex items-center space-x-2 mb-6">
          <Clock className="w-6 h-6 text-blue-500" />
          <h2 className="text-2xl font-bold text-gray-900">最近使用</h2>
        </div>
        <div className="bg-blue-50 rounded-lg p-6 text-center">
          <p className="text-gray-600 mb-4">您还没有使用过任何工具</p>
          <Button variant="outline" className="border-blue-600 text-blue-600">
            探索工具
          </Button>
        </div>
      </section>
    </div>
  )
}