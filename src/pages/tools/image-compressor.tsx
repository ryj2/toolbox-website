import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Image, Upload, Download, RotateCcw } from "lucide-react"

export default function ImageCompressor() {
  const [originalImage, setOriginalImage] = useState<string | null>(null)
  const [compressedImage, setCompressedImage] = useState<string | null>(null)
  const [quality, setQuality] = useState(80)
  const [isProcessing, setIsProcessing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setOriginalImage(e.target?.result as string)
        setCompressedImage(null)
      }
      reader.readAsDataURL(file)
    }
  }

  const compressImage = () => {
    if (!originalImage) return

    setIsProcessing(true)
    
    // 模拟压缩过程
    setTimeout(() => {
      const img = new Image()
      img.src = originalImage
      img.onload = () => {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')
        
        // 计算压缩后的尺寸（保持宽高比）
        const maxWidth = 800
        const maxHeight = 600
        let width = img.width
        let height = img.height

        if (width > maxWidth) {
          height = (height * maxWidth) / width
          width = maxWidth
        }
        if (height > maxHeight) {
          width = (width * maxHeight) / height
          height = maxHeight
        }

        canvas.width = width
        canvas.height = height
        
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height)
          const compressedDataUrl = canvas.toDataURL('image/jpeg', quality / 100)
          setCompressedImage(compressedDataUrl)
        }
        setIsProcessing(false)
      }
    }, 1000)
  }

  const handleDownload = () => {
    if (!compressedImage) return

    const link = document.createElement('a')
    link.download = 'compressed-image.jpg'
    link.href = compressedImage
    link.click()
  }

  const handleReset = () => {
    setOriginalImage(null)
    setCompressedImage(null)
    setQuality(80)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const getFileSize = (dataUrl: string) => {
    const base64 = dataUrl.split(',')[1]
    const binaryLength = window.atob(base64).length
    return Math.round(binaryLength / 1024) // KB
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* 页面标题 */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Image className="w-8 h-8 text-blue-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">图片压缩工具</h1>
          </div>
          <p className="text-gray-600">
            压缩图片文件大小，优化网页加载速度
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 上传和设置区域 */}
          <Card>
            <CardHeader>
              <CardTitle>上传图片</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                {originalImage ? (
                  <div className="space-y-4">
                    <img 
                      src={originalImage} 
                      alt="原始图片" 
                      className="max-h-40 mx-auto rounded"
                    />
                    <p className="text-sm text-gray-600">
                      图片已上传，准备压缩
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                    <p className="text-gray-600">拖放图片到这里或点击上传</p>
                    <Button 
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      选择图片
                    </Button>
                  </div>
                )}
                <Input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>

              {originalImage && (
                <>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">压缩质量: {quality}%</label>
                    <Slider
                      value={[quality]}
                      onValueChange={([value]) => setQuality(value)}
                      max={100}
                      min={10}
                      step={5}
                    />
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>低质量</span>
                      <span>高质量</span>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button 
                      onClick={compressImage} 
                      disabled={isProcessing}
                      className="flex-1 bg-blue-600 hover:bg-blue-700"
                    >
                      {isProcessing ? "压缩中..." : "开始压缩"}
                    </Button>
                    <Button variant="outline" onClick={handleReset}>
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* 结果区域 */}
          <Card>
            <CardHeader>
              <CardTitle>压缩结果</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {compressedImage ? (
                <div className="space-y-4">
                  <img 
                    src={compressedImage} 
                    alt="压缩后图片" 
                    className="max-h-40 mx-auto rounded"
                  />
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="text-center p-3 bg-gray-50 rounded">
                      <div className="font-semibold">原始大小</div>
                      <div className="text-blue-600">{originalImage ? getFileSize(originalImage) : 0} KB</div>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded">
                      <div className="font-semibold">压缩后</div>
                      <div className="text-green-600">{getFileSize(compressedImage)} KB</div>
                    </div>
                  </div>
                  <Button 
                    onClick={handleDownload}
                    className="w-full bg-green-600 hover:bg-green-700 flex items-center"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    下载压缩图片
                  </Button>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-400">
                  <Image className="w-16 h-16 mx-auto mb-4" />
                  <p>压缩结果将显示在这里</p>
                </div>
              )}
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
                <li>上传需要压缩的图片文件（支持 JPG、PNG 等格式）</li>
                <li>调整压缩质量滑块控制压缩程度（数值越小文件越小但质量越低）</li>
                <li>点击"开始压缩"按钮进行处理</li>
                <li>压缩完成后可以预览效果并下载压缩后的图片</li>
                <li>建议压缩质量设置在60-80之间以获得最佳平衡</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}