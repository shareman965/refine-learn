import type { PageType } from '~/interfaces'

import { FrontpageMiscEdit } from './edit'

export const FrontpageMiscPage: PageType = {
  path: 'frontpage-misc',
  label: 'Frontpage Misc',
  index: FrontpageMiscEdit,
  parent: 'content',
  withLayout: true,
}
