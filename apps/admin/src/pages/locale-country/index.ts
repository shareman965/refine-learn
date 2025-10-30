import type { PageType } from '~/interfaces'

import { LocaleCountryCreate } from './create'
import { LocaleCountryEdit } from './edit'
import { LocaleCountryList } from './list'

export const LocaleCountryPage: PageType = {
  path: 'countries',
  label: 'Countries',
  index: LocaleCountryList,
  create: LocaleCountryCreate,
  edit: LocaleCountryEdit,
  parent: 'localization',
  withLayout: true,
}
