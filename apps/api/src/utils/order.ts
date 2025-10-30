import { format } from 'date-fns'

export const generateOrderNumber = () =>
  `A${format(new Date(), 'yyMMdd')}${String(Math.floor(Math.random() * 1000000)).padStart(6, '0')}`
