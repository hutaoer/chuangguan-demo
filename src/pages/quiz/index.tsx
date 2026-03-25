import { View, Text, Radio, RadioGroup, Checkbox, CheckboxGroup, Button } from '@tarojs/components'
import { useState, useEffect } from 'react'
import { useRouter } from '@tarojs/taro'
import { mockQuestions } from '../../mock/data'
import { Question } from '../../types'
import './index.scss'

export default function Quiz () {
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | string[]>([])
  const [showFeedback, setShowFeedback] = useState(false)
  const [answers, setAnswers] = useState<Record<string, boolean>>({})

  const currentQuestion: Question = mockQuestions[currentIndex]
  const progress = ((currentIndex + 1) / mockQuestions.length) * 100

  const handleSingleSelect = (e: any) => {
    if (!showFeedback) {
      setSelectedAnswer(e.detail.value)
    }
  }

  const handleMultiSelect = (e: any) => {
    if (!showFeedback) {
      setSelectedAnswer(e.detail.value)
    }
  }

  const handleJudgeSelect = (value: string) => {
    if (!showFeedback) {
      setSelectedAnswer(value)
    }
  }

  const handleSubmit = () => {
    const isCorrect = Array.isArray(currentQuestion.correctAnswer)
      ? JSON.stringify(selectedAnswer.sort()) === JSON.stringify(currentQuestion.correctAnswer.sort())
      : selectedAnswer === currentQuestion.correctAnswer

    setAnswers(prev => ({ ...prev, [currentQuestion.id]: isCorrect }))
    setShowFeedback(true)
  }

  const handleNext = () => {
    if (currentIndex < mockQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1)
      setSelectedAnswer([])
      setShowFeedback(false)
    } else {
      // 闯关完成，生成结果
      const correctCount = Object.values(answers).filter(Boolean).length + (answers[currentQuestion.id] ? 1 : 0)
      const accuracy = Math.round((correctCount / mockQuestions.length) * 100)
      router.redirectTo({
        url: `/pages/success/index?accuracy=${accuracy}&correct=${correctCount}&total=${mockQuestions.length}`
      })
    }
  }

  const getOptionClass = (optionId: string) => {
    const baseClass = 'option-item'
    if (!showFeedback) {
      return selectedAnswer.includes(optionId) ? `${baseClass} selected` : baseClass
    }

    const isCorrectAnswer = Array.isArray(currentQuestion.correctAnswer)
      ? currentQuestion.correctAnswer.includes(optionId)
      : currentQuestion.correctAnswer === optionId

    const isSelected = Array.isArray(selectedAnswer)
      ? selectedAnswer.includes(optionId)
      : selectedAnswer === optionId

    if (isCorrectAnswer) return `${baseClass} correct`
    if (isSelected && !isCorrectAnswer) return `${baseClass} incorrect`
    return baseClass
  }

  const renderOptions = () => {
    if (currentQuestion.type === 'single') {
      return (
        <RadioGroup onChange={handleSingleSelect}>
          {currentQuestion.options.map(option => (
            <View
              key={option.id}
              className={getOptionClass(option.id)}
              onClick={() => !showFeedback && handleJudgeSelect(option.id)}
            >
              <View className='option-content'>
                <Radio
                  value={option.id}
                  checked={selectedAnswer === option.id}
                  disabled={showFeedback}
                  color={showFeedback ? undefined : '#ff6b35'}
                />
                <Text className='option-label'>{option.id}</Text>
                <Text className='option-text'>{option.text}</Text>
              </View>
            </View>
          ))}
        </RadioGroup>
      )
    }

    if (currentQuestion.type === 'multiple') {
      return (
        <CheckboxGroup onChange={handleMultiSelect}>
          {currentQuestion.options.map(option => (
            <View
              key={option.id}
              className={getOptionClass(option.id)}
            >
              <View className='option-content'>
                <Checkbox
                  value={option.id}
                  checked={Array.isArray(selectedAnswer) && selectedAnswer.includes(option.id)}
                  disabled={showFeedback}
                  color={showFeedback ? undefined : '#ff6b35'}
                />
                <Text className='option-label'>{option.id}</Text>
                <Text className='option-text'>{option.text}</Text>
              </View>
            </View>
          ))}
        </CheckboxGroup>
      )
    }

    // 判断题
    return (
      <View className='judge-options'>
        {currentQuestion.options.map(option => (
          <View
            key={option.id}
            className={getOptionClass(option.id)}
            onClick={() => !showFeedback && handleJudgeSelect(option.id)}
          >
            <Text className='judge-text'>{option.text}</Text>
          </View>
        ))}
      </View>
    )
  }

  const isAnswerCorrect = answers[currentQuestion.id]

  return (
    <View className='quiz'>
      {/* 顶部进度 */}
      <View className='quiz-header'>
        <View className='progress-info'>
          <Text className='level-text'>第 {currentIndex + 1} 关</Text>
          <Text className='total-text'>共 {mockQuestions.length} 关</Text>
        </View>
        <View className='progress-bar'>
          <View className='progress-fill' style={{ width: `${progress}%` }} />
        </View>
      </View>

      {/* 题目卡片 */}
      <View className='question-card'>
        <View className='question-header'>
          <View className={`type-tag ${currentQuestion.type}`}>
            <Text>
              {currentQuestion.type === 'single' && '单选题'}
              {currentQuestion.type === 'multiple' && '多选题'}
              {currentQuestion.type === 'judge' && '判断题'}
            </Text>
          </View>
          <View className={`difficulty-tag ${currentQuestion.difficulty}`}>
            <Text>
              {currentQuestion.difficulty === 'easy' && '基础'}
              {currentQuestion.difficulty === 'medium' && '进阶'}
              {currentQuestion.difficulty === 'hard' && '综合'}
            </Text>
          </View>
        </View>

        <Text className='question-text'>{currentQuestion.question}</Text>

        <View className='options-container'>
          {renderOptions()}
        </View>

        {currentQuestion.type === 'multiple' && !showFeedback && (
          <Text className='multi-hint'>可选择多个答案</Text>
        )}
      </View>

      {/* 底部操作 */}
      <View className='bottom-action'>
        {!showFeedback ? (
          <Button
            className={`submit-btn ${selectedAnswer.length > 0 ? 'active' : ''}`}
            onClick={handleSubmit}
            disabled={selectedAnswer.length === 0}
          >
            确认答案
          </Button>
        ) : (
          <View className='feedback-footer'>
            <View className={`feedback-result ${isAnswerCorrect ? 'correct' : 'incorrect'}`}>
              <Text className='result-icon'>{isAnswerCorrect ? '✓' : '✗'}</Text>
              <Text className='result-text'>{isAnswerCorrect ? '回答正确' : '回答错误'}</Text>
            </View>
            <Button className='next-btn' onClick={handleNext}>
              {currentIndex < mockQuestions.length - 1 ? '下一关' : '查看报告'}
            </Button>
          </View>
        )}
      </View>
    </View>
  )
}
