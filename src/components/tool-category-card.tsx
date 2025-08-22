import { Link } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ToolCategory } from "@/data/tool-categories"

interface ToolCategoryCardProps {
  category: ToolCategory
}

export default function ToolCategoryCard({ category }: ToolCategoryCardProps) {
  const IconComponent = category.icon

  return (
    <Link to="/tools/text-length-counter">
      <Card className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-2 hover:border-blue-300">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className={`p-3 rounded-full bg-blue-50 group-hover:bg-blue-100 transition-colors`}>
            <IconComponent className={`w-6 h-6 ${category.color}`} />
          </div>
          <span className="text-sm text-gray-500">{category.toolCount}个工具</span>
        </div>
      </CardHeader>
      <CardContent>
        <CardTitle className="text-lg mb-2">{category.name}</CardTitle>
        <p className="text-gray-600 text-sm leading-relaxed">
          {category.description}
        </p>
        <div className="mt-4">
          <span className="text-blue-600 text-sm font-medium group-hover:text-blue-700 transition-colors">
            查看工具 →
          </span>
        </div>
      </CardContent>
      </Card>
    </Link>
  )
}
