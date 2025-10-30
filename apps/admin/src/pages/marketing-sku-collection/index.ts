import type { PageType } from '~/interfaces'

import { MarketingSkuCollectionCreate } from './create'
import { MarketingSkuCollectionEdit } from './edit'
import { MarketingSkuCollectionList } from './list'

export const MarketingSkuCollectionPage: PageType = {
  path: 'marketing-sku-collections',
  label: 'Sku Collections',
  index: MarketingSkuCollectionList,
  create: MarketingSkuCollectionCreate,
  edit: MarketingSkuCollectionEdit,
  parent: 'marketing',
  withLayout: true,
}
