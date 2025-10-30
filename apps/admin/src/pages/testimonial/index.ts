import type { PageType } from '~/interfaces'

import { TestimonialCreate } from './create'
import { TestimonialEdit } from './edit'
import { TestimonialList } from './list'

export const TestimonialPage: PageType = {
  path: 'testimonials',
  label: 'Testimonials',
  index: TestimonialList,
  create: TestimonialCreate,
  edit: TestimonialEdit,
  parent: 'content',
  withLayout: true,
}
