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
  | 'growth-models'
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
  vutVariantBestScores?: Partial<Record<'A' | 'B' | 'D' | 'F' | 'G', number>>
}

export const DEFAULT_PROGRESS: TrainerProgress = {
  completedChallenges: [],
  bestQuizScore: 0,
  bestQuizTotal: 40,
  gdpGameBestScore: 0,
  gdpGameTotal: 10,
  visitedModules: ['as-ad'],
  bestMakro1TestScore: 0,
  bestMakro2ExamScore: 0,
  solvedCalcCount: 0,
  vutVariantBestScores: {},
}
