import { format } from 'date-fns'

export const generateSaleNumber = () =>
  `V${format(new Date(), 'yyMMdd')}${String(Math.floor(Math.random() * 1000000)).padStart(6, '0')}`
