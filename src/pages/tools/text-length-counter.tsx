import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { FileText, Copy, RotateCcw } from "lucide-react"

export default function TextLengthCounter() {
  const [text, setText] = useState("")
  const [result, setResult] = useState({
    characters: 0,
    charactersNoSpaces: 0,
    words: 0,
    lines: 0
  })

  const calculateStats = (inputText: string) => {
    const characters = inputText.length
    const charactersNoSpaces = inputText.replace(/\s/g, '').length
    const words = inputText.trim() ? inputText.trim().split(/\s+/).length : 0
    const lines = inputText ? inputText.split('\n').length : 0

    setResult({
      characters,
      charactersNoSpaces,
      words,
      lines
    })
  }

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value
    setText(newText)
    calculateStats(newText)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(result, null, 2))
      alert('统计结果已复制到剪贴板！')
    } catch (err) {
      console.error('复制失败:', err)
    }
  }

  const handleReset = () => {
    setText("")
    setResult({
      characters: 0,
      charactersNoSpaces: 0,
      words: 0,
      lines: 0
    })
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* 页面标题 */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <FileText className="w-8 h-8 text-blue-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">文本长度计算器</h1>
          </div>
          <p className="text-gray-600">
            实时计算文本的字符数、字数、行数等统计信息
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 输入区域 */}
          <Card>
            <CardHeader>
              <CardTitle>输入文本</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="请输入要统计的文本..."
                value={text}
                onChange={handleTextChange}
                className="min-h-[200px] resize-none"
              />
              <div className="flex justify-end space-x-2 mt-4">
                <Button variant="outline" onClick={handleReset} className="flex items-center">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  清空
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 结果区域 */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>统计结果</CardTitle>
              <Button variant="outline" size="sm" onClick={handleCopy} className="flex items-center">
                <Copy className="w-4 h-4 mr-1" />
                复制
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">总字符数：</span>
                  <span className="text-2xl font-bold text-blue-600">{result.characters}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">不含空格字符数：</span>
                  <span className="text-2xl font-bold text-green-600">{result.charactersNoSpaces}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">单词数：</span>
                  <span className="text-2xl font-bold text-purple-600">{result.words}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">行数：</span>
                  <span className="text-2xl font-bold text-orange-600">{result.lines}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 使用说明 */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>使用说明</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm text-gray-600">
              <ul className="list-disc list-inside space-y-1">
                <li>在左侧文本框中输入或粘贴需要统计的文本内容</li>
                <li>统计结果会实时更新显示在右侧面板中</li>
                <li>支持中英文混合文本的统计</li>
                <li>点击"复制"按钮可以将统计结果复制到剪贴板</li>
                <li>点击"清空"按钮可以重置所有内容</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}