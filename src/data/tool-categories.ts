import { FileText, Image, Calculator, Code, Database, Settings } from "lucide-react"

export interface ToolCategory {
  id: string
  name: string
  description: string
  icon: React.ComponentType<any>
  color: string
  toolCount: number
}

export const toolCategories: ToolCategory[] = [
  {
    id: "text",
    name: "文本处理",
    description: "各种文本编辑、格式化和转换工具",
    icon: FileText,
    color: "text-blue-600",
    toolCount: 12
  },
  {
    id: "image",
    name: "图片工具",
    description: "图片编辑、压缩和格式转换工具",
    icon: Image,
    color: "text-green-600",
    toolCount: 8
  },
  {
    id: "calculator",
    name: "计算工具",
    description: "数学计算、单位转换和金融计算",
    icon: Calculator,
    color: "text-purple-600",
    toolCount: 15
  },
  {
    id: "code",
    name: "编程工具",
    description: "代码格式化、验证和转换工具",
    icon: Code,
    color: "text-orange-600",
    toolCount: 10
  },
  {
    id: "data",
    name: "数据处理",
    description: "数据转换、格式化和分析工具",
    icon: Database,
    color: "text-red-600",
    toolCount: 7
  },
  {
    id: "utilities",
    name: "实用工具",
    description: "各种日常实用小工具集合",
    icon: Settings,
    color: "text-gray-600",
    toolCount: 20
  }
]