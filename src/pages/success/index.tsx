import { View, Text, Button } from '@tarojs/components'
import { useRouter } from '@tarojs/taro'
import { useEffect, useState } from 'react'
import { navigateTo, redirectTo } from '@tarojs/taro'
import './index.scss'

export default function Success () {
  const router = useRouter()
  const [showConfetti, setShowConfetti] = useState(true)

  const { accuracy = 0, correct = 0, total = 0 } = router.params

  useEffect(() => {
    setTimeout(() => {
      setShowConfetti(false)
    }, 3000)
  }, [])

  const handleViewReport = () => {
    redirectTo({
      url: `/pages/report/index?accuracy=${accuracy}&correct=${correct}&total=${total}`
    })
  }

  const handleShare = () => {
    navigateTo({
      url: `/pages/share/index?accuracy=${accuracy}`
    })
  }

  const handleRestart = () => {
    redirectTo({ url: '/pages/knowledge-input/index' })
  }

  const getGradeText = () => {
    if (Number(accuracy) >= 90) return '太棒了！'
    if (Number(accuracy) >= 70) return '很不错！'
    if (Number(accuracy) >= 50) return '继续加油！'
    return '再接再厉！'
  }

  const getGradeEmoji = () => {
    if (Number(accuracy) >= 90) return '🏆'
    if (Number(accuracy) >= 70) return '🌟'
    if (Number(accuracy) >= 50) return '💪'
    return '📚'
  }

  return (
    <View className='success'>
      {showConfetti && (
        <View className='confetti-container'>
          {[...Array(20)].map((_, i) => (
            <View
              key={i}
              className='confetti'
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                backgroundColor: ['#ff6b35', '#22c55e', '#1e3a5f', '#fbbf24'][Math.floor(Math.random() * 4)]
              }}
            />
          ))}
        </View>
      )}

      <View className='success-content'>
        <View className='grade-badge'>
          <Text className='grade-emoji'>{getGradeEmoji()}</Text>
        </View>

        <Text className='grade-text'>{getGradeText()}</Text>
        <Text className='subtitle-text'>恭喜你完成了本次闯关学习</Text>

        <View className='stats-card'>
          <View className='stat-main'>
            <Text className='stat-value'>{accuracy}%</Text>
            <Text className='stat-label'>正确率</Text>
          </View>
          <View className='stat-divider' />
          <View className='stat-secondary'>
            <Text className='stat-value'>{correct}/{total}</Text>
            <Text className='stat-label'>答对题数</Text>
          </View>
        </View>

        <View className='action-buttons'>
          <Button className='btn-primary' onClick={handleViewReport}>
            查看完整报告
          </Button>
          <Button className='btn-secondary' onClick={handleShare}>
            分享成绩
          </Button>
          <Button className='btn-ghost' onClick={handleRestart}>
            再闯一次
          </Button>
        </View>
      </View>
    </View>
  )
}
