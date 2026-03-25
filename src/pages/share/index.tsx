import { View, Text, Button } from '@tarojs/components'
import { useRouter } from '@tarojs/taro'
import { useEffect, useState } from 'react'
import './index.scss'

export default function Share () {
  const router = useRouter()
  const { accuracy = 0 } = router.params

  const [posterUrl, setPosterUrl] = useState('')

  useEffect(() => {
    // 模拟生成海报
    setTimeout(() => {
      setPosterUrl('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iIzFlM2E1ZiIvPjx0ZXh0IHg9IjE1MCIgeT0iODAiIGZvbnQtZmFtaWx5PSJBcHBsaWNTeXN0ZW0iIGZvbnQtc2l6ZT0iNDgiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5BSSDnrqTsn6N0b+W5mzwvdGV4dD48dGV4dCB4PSIxNTAiIHk9IjE2MCIgZm9udC1mYW1pbHk9IkFwcGxpY1N5c3RlbSIgZm9udC1zaXplPSIyMCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPk3lm77sgojqiY/FsMW4z6jPnsyi07LQk8L3RleHQ+PC9zdmc+')
    }, 500)
  }, [])

  const handleSave = () => {
    // 实际项目中这里会调用保存图片到相册的 API
    console.log('保存海报')
  }

  const handleBack = () => {
    router.redirectTo({ url: '/pages/index/index' })
  }

  const getGradeText = () => {
    if (Number(accuracy) >= 90) return '学神'
    if (Number(accuracy) >= 70) return '学霸'
    if (Number(accuracy) >= 50) return '学民'
    return '学渣'
  }

  return (
    <View className='share'>
      <View className='share-header'>
        <Text className='header-title'>分享海报</Text>
        <Text className='header-subtitle'>生成你的专属学习成就卡</Text>
      </View>

      <View className='poster-container'>
        <View className='poster'>
          {/* 顶部背景 */}
          <View className='poster-top'>
            <Text className='app-name'>AI闯关学习</Text>
          </View>

          {/* 成绩展示 */}
          <View className='poster-stats'>
            <View className='grade-badge'>
              <Text className='grade-emoji'>
                {Number(accuracy) >= 70 ? '🏆' : '💪'}
              </Text>
              <Text className='grade-text'>{getGradeText()}</Text>
            </View>

            <View className='accuracy-display'>
              <Text className='accuracy-value'>{accuracy}%</Text>
              <Text className='accuracy-label'>正确率</Text>
            </View>
          </View>

          {/* 装饰 */}
          <View className='poster-decor'>
            <Text className='decor-text'>🧠 趣味学习</Text>
            <Text className='decor-text'>⚡ 即时反馈</Text>
            <Text className='decor-text'>📈 持续成长</Text>
          </View>

          {/* 二维码占位 */}
          <View className='qrcode-area'>
            <View className='qrcode-placeholder'>
              <Text className='qrcode-icon'>📱</Text>
              <Text className='qrcode-text'>扫码体验</Text>
            </View>
          </View>
        </View>
      </View>

      <View className='bottom-actions'>
        <Button className='save-btn' onClick={handleSave}>
          保存图片
        </Button>
        <Button className='back-btn' onClick={handleBack}>
          返回首页
        </Button>
      </View>
    </View>
  )
}
