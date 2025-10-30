export type SellerProblemQuestionResponse = {
  basePrice: number
  problems: {
    id: string
    name: string
    priceReduction: number
  }[]
}

export type SellerConditionQuestionResponse = {
  questions: {
    id: string
    name: string
    options: {
      id: string
      name: string
    }[]
  }[]
  combinations: {
    id: string
    choices: {
      conditionId: string
      optionId: string
    }[]
    c2cPrice: number
    c2bPrice: number
  }[]
}
