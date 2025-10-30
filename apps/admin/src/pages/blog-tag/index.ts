import type { PageType } from '~/interfaces'

import { BlogTagCreate } from './create'
import { BlogTagEdit } from './edit'
import { BlogTagList } from './list'

export const BlogTagPage: PageType = {
  path: 'blog-tags',
  label: 'Blog Tags',
  index: BlogTagList,
  create: BlogTagCreate,
  edit: BlogTagEdit,
  parent: 'content',
  withLayout: true,
}
