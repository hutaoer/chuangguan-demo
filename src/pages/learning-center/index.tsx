import { View, Text } from '@tarojs/components'
import { useRouter } from '@tarojs/taro'
import './index.scss'

export default function LearningCenter () {
  const router = useRouter()

  const handleBack = () => {
    router.navigateBack()
  }

  // Mock 数据
  const stats = {
    totalLearnings: 12,
    averageAccuracy: 78,
    totalTime: 65,
    knowledgeAreas: 5
  }

  const accuracyTrend = [65, 72, 70, 75, 78, 82, 78]

  return (
    <View className='learning-center'>
      <View className='header'>
        <View className='header-bg' />
        <Text className='page-title'>学习数据中心</Text>
      </View>

      {/* 核心数据 */}
      <View className='core-stats'>
        <View className='stats-grid'>
          <View className='stat-card'>
            <Text className='stat-icon'>📚</Text>
            <Text className='stat-value'>{stats.totalLearnings}</Text>
            <Text className='stat-label'>学习次数</Text>
          </View>
          <View className='stat-card'>
            <Text className='stat-icon'>🎯</Text>
            <Text className='stat-value'>{stats.averageAccuracy}%</Text>
            <Text className='stat-label'>平均正确率</Text>
          </View>
          <View className='stat-card'>
            <Text className='stat-icon'>⏱️</Text>
            <Text className='stat-value'>{stats.totalTime}min</Text>
            <Text className='stat-label'>累计学习</Text>
          </View>
          <View className='stat-card'>
            <Text className='stat-icon'>🧠</Text>
            <Text className='stat-value'>{stats.knowledgeAreas}</Text>
            <Text className='stat-label'>知识领域</Text>
          </View>
        </View>
      </View>

      {/* 正确率趋势 */}
      <View className='trend-section'>
        <Text className='section-title'>正确率趋势</Text>
        <View className='trend-card'>
          <View className='trend-chart'>
            {accuracyTrend.map((value, idx) => (
              <View key={idx} className='chart-bar-container'>
                <View
                  className='chart-bar'
                  style={{ height: `${value}%` }}
                />
                <Text className='chart-label'>第{idx + 1}次</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* 知识领域分布 */}
      <View className='areas-section'>
        <Text className='section-title'>知识领域分布</Text>
        <View className='areas-card'>
          <View className='area-item'>
            <View className='area-info'>
              <Text className='area-name'>人工智能</Text>
              <Text className='area-count'>5 次</Text>
            </View>
            <View className='area-bar'>
              <View className='area-fill' style={{ width: '50%' }} />
            </View>
          </View>
          <View className='area-item'>
            <View className='area-info'>
              <Text className='area-name'>Python编程</Text>
              <Text className='area-count'>3 次</Text>
            </View>
            <View className='area-bar'>
              <View className='area-fill' style={{ width: '30%' }} />
            </View>
          </View>
          <View className='area-item'>
            <View className='area-info'>
              <Text className='area-name'>数据结构</Text>
              <Text className='area-count'>2 次</Text>
            </View>
            <View className='area-bar'>
              <View className='area-fill' style={{ width: '20%' }} />
            </View>
          </View>
          <View className='area-item'>
            <View className='area-info'>
              <Text className='area-name'>其他</Text>
              <Text className='area-count'>2 次</Text>
            </View>
            <View className='area-bar'>
              <View className='area-fill' style={{ width: '20%' }} />
            </View>
          </View>
        </View>
      </View>
    </View>
  )
}
