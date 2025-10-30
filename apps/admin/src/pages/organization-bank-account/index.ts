import type { PageType } from '~/interfaces'

import { OrganizationBankAccountCreate } from './create'
import { OrganizationBankAccountEdit } from './edit'
import { OrganizationBankAccountList } from './list'

export const OrganizationBankAccountPage: PageType = {
  path: 'organization-bank-accounts',
  label: 'Bank Accounts',
  index: OrganizationBankAccountList,
  create: OrganizationBankAccountCreate,
  edit: OrganizationBankAccountEdit,
  parent: 'finance',
  withLayout: true,
}
