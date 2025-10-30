import type { PageType } from '~/interfaces'

import { BankAccountEdit } from './edit'
import { BankAccountList } from './list'

export const BankAccountPage: PageType = {
  path: 'bank-accounts',
  label: 'Bank Accounts',
  index: BankAccountList,
  edit: BankAccountEdit,
  parent: 'customer',
  withLayout: true,
}
