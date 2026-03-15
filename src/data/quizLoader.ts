import data_32403_2022_e1 from './questions/32403-2022-e1.json'
import data_32405_2022_e1 from './questions/32405-2022-e1.json'
import data_32405_2022_e2 from './questions/32405-2022-e2.json'
import data_32405_2023_e1 from './questions/32405-2023-e1.json'
import data_32405_2023_e2 from './questions/32405-2023-e2.json'
import data_32406_2022_e1 from './questions/32406-2022-e1.json'

export interface QuizOption {
  label: string
  text: string
}

export interface QuizPassage {
  id: string
  title: string
  text: string
}

export interface QuizQuestion {
  id: string
  number: string
  type: 'multiple-choice' | 'numeric' | 'written'
  text: string
  passageId?: string
  requiresDiagram: boolean
  diagramHint?: string | null
  options: QuizOption[] | null
  correctAnswer: string | null
  acceptableAnswers?: string[] | null
  wordLimit?: string | null
  markingCriteria?: string | string[] | null
  marks: number | null
}

export interface QuizData {
  paperId: string
  subject: string
  subjectName: string
  year: number
  event: string
  examPdfPath: string
  schedulePdfPath: string | null
  passages: QuizPassage[] | null
  questions: QuizQuestion[]
  totalAutoMarkable?: number
  totalQuestions?: number
}

const quizMap: Record<string, QuizData> = {
  '32403-2022-e1': data_32403_2022_e1 as unknown as QuizData,
  '32405-2022-e1': data_32405_2022_e1 as unknown as QuizData,
  '32405-2022-e2': data_32405_2022_e2 as unknown as QuizData,
  '32405-2023-e1': data_32405_2023_e1 as unknown as QuizData,
  '32405-2023-e2': data_32405_2023_e2 as unknown as QuizData,
  '32406-2022-e1': data_32406_2022_e1 as unknown as QuizData,
}

export function getQuizData(quizId: string): QuizData | null {
  return quizMap[quizId] ?? null
}
