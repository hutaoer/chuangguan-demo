import { View, Text, Button, ScrollView } from '@tarojs/components'
import { useRouter } from '@tarojs/taro'
import { useEffect, useState } from 'react'
import { navigateTo, redirectTo } from '@tarojs/taro'
import { mockQuestions, generateMockReport } from '../../mock/data'
import { LearningReport } from '../../types'
import './index.scss'

export default function Report () {
  const router = useRouter()
  const [report, setReport] = useState<LearningReport | null>(null)

  const { accuracy = 0, correct = 0, total = 0 } = router.params

  useEffect(() => {
    const reportData = generateMockReport(Number(accuracy))
    setReport(reportData)
  }, [accuracy])

  const handleShare = () => {
    navigateTo({
      url: `/pages/share/index?accuracy=${accuracy}`
    })
  }

  const handleRestart = () => {
    redirectTo({ url: '/pages/knowledge-input/index' })
  }

  if (!report) return null

  return (
    <ScrollView className='report' scrollY>
      {/* 顶部统计 */}
      <View className='report-header'>
        <View className='header-bg' />
        <View className='header-content'>
          <Text className='report-title'>学习报告</Text>
          <View className='main-stats'>
            <View className='accuracy-circle'>
              <Text className='accuracy-value'>{accuracy}%</Text>
              <Text className='accuracy-label'>正确率</Text>
            </View>
          </View>
          <Text className='topic-name'>{report.topic}</Text>
          <Text className='report-date'>{report.date}</Text>
        </View>
      </View>

      {/* 正确率详情 */}
      <View className='stats-section'>
        <View className='stats-row'>
          <View className='stat-item'>
            <Text className='stat-value correct'>{correct}</Text>
            <Text className='stat-label'>答对</Text>
          </View>
          <View className='stat-item'>
            <Text className='stat-value incorrect'>{Number(total) - Number(correct)}</Text>
            <Text className='stat-label'>答错</Text>
          </View>
          <View className='stat-item'>
            <Text className='stat-value total'>{total}</Text>
            <Text className='stat-label'>总题数</Text>
          </View>
        </View>
      </View>

      {/* 知识要点 */}
      <View className='knowledge-section'>
        <View className='section-header'>
          <Text className='section-icon'>📝</Text>
          <Text className='section-title'>知识要点回顾</Text>
        </View>
        <View className='knowledge-list'>
          {report.knowledgePoints.map((point, idx) => (
            <View className='knowledge-item' key={idx}>
              <View className='knowledge-tag'>{idx + 1}</View>
              <Text className='knowledge-text'>{point}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* AI 总结 */}
      <View className='summary-section'>
        <View className='section-header'>
          <Text className='section-icon'>🤖</Text>
          <Text className='section-title'>AI 学习总结</Text>
        </View>
        <View className='summary-card'>
          <Text className='summary-text'>{report.summary}</Text>
        </View>
      </View>

      {/* 题目回顾 */}
      <View className='review-section'>
        <View className='section-header'>
          <Text className='section-icon'>📋</Text>
          <Text className='section-title'>答题回顾</Text>
        </View>
        {mockQuestions.map((question, idx) => (
          <View className='review-item' key={question.id}>
            <View className='review-header'>
              <Text className='review-number'>第 {idx + 1} 题</Text>
              <View className={`review-result ${report.results[idx]?.isCorrect ? 'correct' : 'incorrect'}`}>
                <Text>{report.results[idx]?.isCorrect ? '✓ 正确' : '✗ 错误'}</Text>
              </View>
            </View>
            <Text className='review-question'>{question.question}</Text>
            <View className='review-answer'>
              <Text className='answer-label'>答案解析：</Text>
              <Text className='answer-text'>{question.explanation}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* 底部操作 */}
      <View className='bottom-actions'>
        <Button className='btn-share' onClick={handleShare}>
          分享报告
        </Button>
        <Button className='btn-restart' onClick={handleRestart}>
          重新学习
        </Button>
      </View>
    </ScrollView>
  )
}
