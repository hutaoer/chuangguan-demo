import { View, Text } from '@tarojs/components'
import { navigateTo } from '@tarojs/taro'
import { mockLearningRecords } from '../../mock/data'
import './index.scss'

export default function History () {
  const handleRecordClick = (recordId: string) => {
    navigateTo({
      url: `/pages/report/index?accuracy=75&correct=6&total=8`
    })
  }

  const handleLearningCenter = () => {
    navigateTo({
      url: '/pages/learning-center/index'
    })
  }

  return (
    <View className='history'>
      {/* 顶部数据卡片 */}
      <View className='data-overview' onClick={handleLearningCenter}>
        <View className='overview-card'>
          <View className='overview-item'>
            <Text className='overview-value'>12</Text>
            <Text className='overview-label'>学习次数</Text>
          </View>
          <View className='overview-divider' />
          <View className='overview-item'>
            <Text className='overview-value'>78%</Text>
            <Text className='overview-label'>平均正确率</Text>
          </View>
          <View className='overview-divider' />
          <View className='overview-item'>
            <Text className='overview-value'>5</Text>
            <Text className='overview-label'>知识领域</Text>
          </View>
        </View>
        <View className='view-more'>
          <Text className='view-more-text'>查看数据中心</Text>
          <Text className='view-more-icon'>›</Text>
        </View>
      </View>

      {/* 历史记录列表 */}
      <View className='records-section'>
        <Text className='section-title'>学习记录</Text>

        {mockLearningRecords.map((record) => (
          <View
            key={record.id}
            className='record-card'
            onClick={() => handleRecordClick(record.id)}
          >
            <View className='record-header'>
              <Text className='record-topic'>{record.topic}</Text>
              <View className={`accuracy-badge ${record.accuracy >= 70 ? 'high' : 'low'}`}>
                <Text>{record.accuracy}%</Text>
              </View>
            </View>

            <View className='record-info'>
              <View className='info-item'>
                <Text className='info-label'>日期</Text>
                <Text className='info-value'>{record.date}</Text>
              </View>
              <View className='info-item'>
                <Text className='info-label'>正确率</Text>
                <Text className='info-value'>{record.correctCount}/{record.totalQuestions}</Text>
              </View>
            </View>

            <View className='record-actions'>
              <View className='action-item'>
                <Text className='action-icon'>📊</Text>
                <Text className='action-text'>查看报告</Text>
              </View>
              <View className='action-item'>
                <Text className='action-icon'>🔄</Text>
                <Text className='action-text'>重新挑战</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  )
}
