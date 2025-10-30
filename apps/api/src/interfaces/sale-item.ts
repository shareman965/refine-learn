import { ProductModelSellerQuestionType } from '~/constants'

export type SaleItemAnswersType = {
  type: ProductModelSellerQuestionType.CONDITION | ProductModelSellerQuestionType.PROBLEM
  CONDITION: { conditionId: string; optionId: string }[]
  PROBLEM: string[]
  EXTRA_PROBLEM?: { id: string; variables?: Record<string, string> }[]
}
