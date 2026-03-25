import { View, Text, Button } from '@tarojs/components'
import { navigateTo, switchTab } from '@tarojs/taro'
import { mockLearningRecords } from '../../mock/data'
import './index.scss'

export default function Index () {
  const recentRecord = mockLearningRecords[0]

  const handleStartLearning = () => {
    navigateTo({ url: '/pages/knowledge-input/index' })
  }

  const handleGoToHistory = () => {
    switchTab({ url: '/pages/history/index' })
  }

  return (
    <View className='index'>
      <View className='header'>
        <View className='logo'>
          <Text className='logo-icon'>🧠</Text>
        </View>
        <Text className='title'>AI闯关学习</Text>
        <Text className='subtitle'>趣味学习，即时反馈</Text>
      </View>

      <View className='main-content'>
        <Button className='start-btn' onClick={handleStartLearning}>
          开始学习
        </Button>

        <View className='quick-stats'>
          <View className='stat-item'>
            <Text className='stat-value'>12</Text>
            <Text className='stat-label'>学习次数</Text>
          </View>
          <View className='stat-item'>
            <Text className='stat-value'>78%</Text>
            <Text className='stat-label'>平均正确率</Text>
          </View>
          <View className='stat-item'>
            <Text className='stat-value'>5</Text>
            <Text className='stat-label'>知识领域</Text>
          </View>
        </View>
      </View>

      {recentRecord && (
        <View className='recent-section'>
          <Text className='section-title'>最近学习</Text>
          <View className='recent-card' onClick={handleGoToHistory}>
            <Text className='recent-topic'>{recentRecord.topic}</Text>
            <View className='recent-info'>
              <Text className='recent-date'>{recentRecord.date}</Text>
              <Text className='recent-accuracy'>{recentRecord.accuracy}%</Text>
            </View>
          </View>
        </View>
      )}
    </View>
  )
}
