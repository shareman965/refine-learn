import type { PageType } from '~/interfaces'

import { LocaleCurrencyCreate } from './create'
import { LocaleCurrencyEdit } from './edit'
import { LocaleCurrencyList } from './list'

export const LocaleCurrencyPage: PageType = {
  path: 'currencies',
  label: 'Currencies',
  index: LocaleCurrencyList,
  create: LocaleCurrencyCreate,
  edit: LocaleCurrencyEdit,
  parent: 'localization',
  withLayout: true,
}
