// 题目类型
export type QuestionType = 'single' | 'multiple' | 'judge'

// 题目难度
export type Difficulty = 'easy' | 'medium' | 'hard'

// 选项
export interface Option {
  id: string
  text: string
}

// 题目
export interface Question {
  id: string
  type: QuestionType
  difficulty: Difficulty
  question: string
  options: Option[]
  correctAnswer: string | string[]
  explanation: string
}

// 知识框架
export interface KnowledgeFramework {
  title: string
  concepts: string[]
  summary: string
}

// 闯关结果
export interface QuizResult {
  questionId: string
  selectedAnswer: string | string[]
  isCorrect: boolean
}

// 学习报告
export interface LearningReport {
  id: string
  topic: string
  date: string
  totalQuestions: number
  correctCount: number
  accuracy: number
  results: QuizResult[]
  knowledgePoints: string[]
  summary: string
}

// 学习记录
export interface LearningRecord {
  id: string
  topic: string
  date: string
  accuracy: number
  totalQuestions: number
  correctCount: number
}
