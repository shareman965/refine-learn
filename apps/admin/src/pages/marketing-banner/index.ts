import type { PageType } from '~/interfaces'

import { MarketingBannerCreate } from './create'
import { MarketingBannerEdit } from './edit'
import { MarketingBannerList } from './list'

export const MarketingBannerPage: PageType = {
  path: 'marketing-banners',
  label: 'Marketing Banners',
  index: MarketingBannerList,
  create: MarketingBannerCreate,
  edit: MarketingBannerEdit,
  parent: 'marketing',
  withLayout: true,
}
