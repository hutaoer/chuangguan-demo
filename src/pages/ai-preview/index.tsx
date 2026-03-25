import { View, Text, Button } from '@tarojs/components'
import { useEffect, useState } from 'react'
import { navigateTo } from '@tarojs/taro'
import { mockKnowledgeFramework, mockQuestions } from '../../mock/data'
import { KnowledgeFramework } from '../../types'
import './index.scss'

export default function AIPreview () {
  const [framework, setFramework] = useState<KnowledgeFramework | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 模拟 AI 解析过程
    setTimeout(() => {
      setFramework(mockKnowledgeFramework)
      setLoading(false)
    }, 1500)
  }, [])

  const handleStartChallenge = () => {
    navigateTo({ url: '/pages/quiz/index' })
  }

  if (loading) {
    return (
      <View className='ai-preview loading'>
        <View className='loading-animation'>
          <Text className='loading-icon'>🤖</Text>
          <Text className='loading-text'>AI 正在解析知识...</Text>
          <View className='loading-dots'>
            <Text className='dot'>.</Text>
            <Text className='dot'>.</Text>
            <Text className='dot'>.</Text>
          </View>
        </View>
      </View>
    )
  }

  if (!framework) return null

  return (
    <View className='ai-preview'>
      <View className='header-section'>
        <Text className='page-title'>AI 知识解析</Text>
        <Text className='page-desc'>已完成知识解析，请确认后开始闯关</Text>
      </View>

      <View className='framework-card'>
        <View className='framework-header'>
          <Text className='framework-icon'>📚</Text>
          <Text className='framework-title'>{framework.title}</Text>
        </View>

        <View className='concepts-section'>
          <Text className='section-label'>涵盖知识点</Text>
          <View className='concepts-list'>
            {framework.concepts.map((concept, idx) => (
              <View className='concept-tag' key={idx}>
                <Text>{concept}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className='summary-section'>
          <Text className='section-label'>学习目标</Text>
          <Text className='summary-text'>{framework.summary}</Text>
        </View>

        <View className='challenge-info'>
          <View className='info-item'>
            <Text className='info-icon'>🎯</Text>
            <Text className='info-value'>{mockQuestions.length} 道题</Text>
          </View>
          <View className='info-item'>
            <Text className='info-icon'>⏱️</Text>
            <Text className='info-value'>约 5 分钟</Text>
          </View>
          <View className='info-item'>
            <Text className='info-icon'>📊</Text>
            <Text className='info-value'>难度递进</Text>
          </View>
        </View>
      </View>

      <View className='bottom-action'>
        <Button className='start-btn' onClick={handleStartChallenge}>
          确认开始闯关
        </Button>
      </View>
    </View>
  )
}
