import { View, Text, Textarea, Button } from '@tarojs/components'
import { useState } from 'react'
import { navigateTo, setStorage } from '@tarojs/taro'
import './index.scss'

export default function KnowledgeInput () {
  const [inputText, setInputText] = useState('')

  const handleSubmit = () => {
    if (inputText.trim()) {
      setStorage({ key: 'knowledgeData', data: { text: inputText.trim() } }).then(() => {
        navigateTo({ url: '/pages/ai-preview/index' })
      })
    }
  }

  return (
    <View className='knowledge-input'>
      <View className='header-section'>
        <Text className='page-title'>输入想学习的知识</Text>
        <Text className='page-desc'>描述你想要学习的知识点，AI将为你生成专属闯关内容</Text>
      </View>

      <View className='input-section'>
        <Textarea
          className='knowledge-textarea'
          placeholder='例如：我想学习人工智能的基础知识，包括机器学习、深度学习等概念...'
          placeholderClass='placeholder'
          value={inputText}
          onInput={(e) => setInputText(e.detail.value)}
          maxlength={500}
        />
        <Text className='char-count'>{inputText.length}/500</Text>
      </View>

      <View className='tips-section'>
        <Text className='tips-title'>小提示</Text>
        <View className='tip-item'>
          <Text className='tip-icon'>💡</Text>
          <Text className='tip-text'>输入越详细，生成的题目越精准</Text>
        </View>
        <View className='tip-item'>
          <Text className='tip-icon'>📚</Text>
          <Text className='tip-text'>可以是一个概念、一本书籍、一个领域</Text>
        </View>
        <View className='tip-item'>
          <Text className='tip-icon'>🎯</Text>
          <Text className='tip-text'>建议包含具体的问题或主题</Text>
        </View>
      </View>

      <View className='bottom-action'>
        <Button
          className={`submit-btn ${inputText.trim() ? 'active' : ''}`}
          onClick={handleSubmit}
          disabled={!inputText.trim()}
        >
          开始闯关
        </Button>
      </View>
    </View>
  )
}
