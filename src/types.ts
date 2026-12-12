export type ModuleId =
  | 'as-ad'
  | 'is-lm'
  | 'gdp-lab'
  | 'inflation-labor'
  | 'business-cycle'
  | 'exchange-rate'
  | 'loanable-funds'
  | 'balance-of-payments'
  | 'money-transmission'
  | 'keynesian-cross'
  | 'four-graph-cascade'
  | 'ad-as-derivation'
  | 'growth-models'
  | 'cheat-sheet'
  | 'exam-trainer'

export interface TrainerProgress {
  completedChallenges: string[]
  bestQuizScore: number
  bestQuizTotal: number
  gdpGameBestScore: number
  gdpGameTotal: number
  visitedModules: ModuleId[]
  bestMakro1TestScore?: number
  bestMakro2ExamScore?: number
  solvedCalcCount?: number
  vutVariantBestScores?: Partial<Record<'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H', number>>
  missedQuestionIds?: string[]
}

export const DEFAULT_PROGRESS: TrainerProgress = {
  completedChallenges: [],
  bestQuizScore: 0,
  bestQuizTotal: 60,
  gdpGameBestScore: 0,
  gdpGameTotal: 10,
  visitedModules: ['exam-trainer'],
  bestMakro1TestScore: 0,
  bestMakro2ExamScore: 0,
  solvedCalcCount: 0,
  vutVariantBestScores: {},
  missedQuestionIds: [],
}
