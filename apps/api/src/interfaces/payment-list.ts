import { PaymentListType } from '~/constants'

export type PaymentListUpcomingItem = {
  date: Date
  type: PaymentListType
  amount: number
  itemsCount: number
  partner: {
    id: string
    name: string
  }
}
