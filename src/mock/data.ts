import { Question, KnowledgeFramework, LearningReport, LearningRecord } from '../types'

// Mock 知识框架
export const mockKnowledgeFramework: KnowledgeFramework = {
  title: '人工智能基础知识',
  concepts: [
    '机器学习的定义与分类',
    '监督学习与无监督学习',
    '神经网络基础',
    '深度学习概念',
    '自然语言处理简介'
  ],
  summary: '本闯关将带你了解人工智能的基础概念，从机器学习到深度学习，逐步建立对AI技术的认知框架。'
}

// Mock 题目数据
export const mockQuestions: Question[] = [
  {
    id: 'q1',
    type: 'single',
    difficulty: 'easy',
    question: '以下哪项是机器学习的主要目标？',
    options: [
      { id: 'A', text: '让计算机像人一样思考' },
      { id: 'B', text: '从数据中自动学习规律并进行预测' },
      { id: 'C', text: '编写复杂的程序代码' },
      { id: 'D', text: '设计更快的计算机硬件' }
    ],
    correctAnswer: 'B',
    explanation: '机器学习的核心目标是从数据中自动发现规律并利用这些规律进行预测和决策，而不仅仅是让计算机像人一样思考或编写代码。'
  },
  {
    id: 'q2',
    type: 'single',
    difficulty: 'easy',
    question: '监督学习与无监督学习的主要区别是什么？',
    options: [
      { id: 'A', text: '监督学习需要标签数据，无监督学习不需要' },
      { id: 'B', text: '监督学习比无监督学习更快' },
      { id: 'C', text: '无监督学习可以处理更多数据' },
      { id: 'D', text: '两者没有本质区别' }
    ],
    correctAnswer: 'A',
    explanation: '监督学习需要带有标签的训练数据来学习输入与输出之间的映射关系，而无监督学习则在没有标签的数据中寻找隐藏的结构和模式。'
  },
  {
    id: 'q3',
    type: 'judge',
    difficulty: 'easy',
    question: '深度学习是机器学习的一个分支。',
    options: [
      { id: 'true', text: '正确' },
      { id: 'false', text: '错误' }
    ],
    correctAnswer: 'true',
    explanation: '深度学习确实是机器学习的一个分支，它主要使用深度神经网络来学习数据的层次化表示，在图像识别、自然语言处理等领域取得了突破性进展。'
  },
  {
    id: 'q4',
    type: 'multiple',
    difficulty: 'medium',
    question: '以下哪些是常见的机器学习算法？（多选）',
    options: [
      { id: 'A', text: '决策树' },
      { id: 'B', text: '支持向量机' },
      { id: 'C', text: '卷积神经网络' },
      { id: 'D', text: '冒泡排序' }
    ],
    correctAnswer: ['A', 'B', 'C'],
    explanation: '决策树、支持向量机和卷积神经网络都是常见的机器学习算法。冒泡排序是一种基础的排序算法，不属于机器学习范畴。'
  },
  {
    id: 'q5',
    type: 'single',
    difficulty: 'medium',
    question: '在神经网络中，"激活函数"的主要作用是什么？',
    options: [
      { id: 'A', text: '加快训练速度' },
      { id: 'B', text: '为网络引入非线性能力' },
      { id: 'C', text: '减少参数数量' },
      { id: 'D', text: '提高内存利用率' }
    ],
    correctAnswer: 'B',
    explanation: '激活函数的主要作用是为神经网络引入非线性特性。如果没有激活函数，无论网络有多少层，都只能学习线性关系，无法处理复杂的非线性问题。'
  },
  {
    id: 'q6',
    type: 'judge',
    difficulty: 'medium',
    question: '训练神经网络时，学习率(learning rate)越大越好。',
    options: [
      { id: 'true', text: '正确' },
      { id: 'false', text: '错误' }
    ],
    correctAnswer: 'false',
    explanation: '学习率过大会导致训练不稳定甚至发散，学习率过小则会使得训练速度太慢。通常需要通过实验找到一个合适的学习率，或使用学习率衰减等策略。'
  },
  {
    id: 'q7',
    type: 'single',
    difficulty: 'hard',
    question: '关于梯度消失问题，以下说法正确的是？',
    options: [
      { id: 'A', text: '只存在于深层神经网络中' },
      { id: 'B', text: '是因为激活函数的梯度太小导致的' },
      { id: 'C', text: '可以通过使用ReLU激活函数缓解' },
      { id: 'D', text: '以上都正确' }
    ],
    correctAnswer: 'D',
    explanation: '梯度消失问题主要出现在深层网络中，由于链式法则中多个小于1的梯度相乘，导致前面层的梯度接近于零。ReLU及其变体可以有效缓解这一问题。'
  },
  {
    id: 'q8',
    type: 'multiple',
    difficulty: 'hard',
    question: '以下哪些技术可以用于防止神经网络过拟合？（多选）',
    options: [
      { id: 'A', text: 'Dropout' },
      { id: 'B', text: '数据增强' },
      { id: 'C', text: '增加模型参数' },
      { id: 'D', text: 'Early Stopping' }
    ],
    correctAnswer: ['A', 'B', 'D'],
    explanation: 'Dropout通过随机丢弃神经元来减少过拟合；数据增强可以增加训练样本的多样性；Early Stopping可以在验证误差开始上升时停止训练。增加模型参数通常会加重过拟合问题。'
  }
]

// Mock 历史记录
export const mockLearningRecords: LearningRecord[] = [
  {
    id: 'lr1',
    topic: '人工智能基础知识',
    date: '2026-03-24',
    accuracy: 87.5,
    totalQuestions: 8,
    correctCount: 7
  },
  {
    id: 'lr2',
    topic: 'Python编程入门',
    date: '2026-03-23',
    accuracy: 75,
    totalQuestions: 8,
    correctCount: 6
  },
  {
    id: 'lr3',
    topic: '数据结构与算法',
    date: '2026-03-20',
    accuracy: 62.5,
    totalQuestions: 8,
    correctCount: 5
  }
]

// Mock 学习报告
export const generateMockReport = (accuracy: number): LearningReport => {
  const correctCount = Math.round(8 * accuracy / 100)
  return {
    id: `report_${Date.now()}`,
    topic: '人工智能基础知识',
    date: new Date().toISOString().split('T')[0],
    totalQuestions: 8,
    correctCount,
    accuracy,
    results: mockQuestions.map((q, idx) => ({
      questionId: q.id,
      selectedAnswer: 'B',
      isCorrect: idx < correctCount
    })),
    knowledgePoints: [
      '机器学习是从数据中自动学习规律的技术',
      '监督学习需要标注数据，无监督学习不需要',
      '深度学习是机器学习的分支，使用神经网络',
      '激活函数为网络引入非线性',
      '梯度消失问题可通过ReLU等方法缓解'
    ],
    summary: '你对人工智能基础知识的掌握较为扎实，特别是在机器学习基本概念和神经网络基础方面表现良好。建议继续深入学习深度学习的高级应用。'
  }
}
