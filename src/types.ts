export type ModuleId =
  | 'as-ad'
  | 'is-lm'
  | 'gdp-lab'
  | 'inflation-labor'
  | 'business-cycle'
  | 'exchange-rate'
  | 'exam-trainer'

export interface TrainerProgress {
  completedChallenges: string[]
  bestQuizScore: number
  bestQuizTotal: number
  gdpGameBestScore: number
  gdpGameTotal: number
  visitedModules: ModuleId[]
}

export const DEFAULT_PROGRESS: TrainerProgress = {
  completedChallenges: [],
  bestQuizScore: 0,
  bestQuizTotal: 20,
  gdpGameBestScore: 0,
  gdpGameTotal: 10,
  visitedModules: ['as-ad'],
}
