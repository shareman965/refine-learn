import type { PageType } from '~/interfaces'

import { QuestionTypeCreate } from './create'
import { QuestionTypeEdit } from './edit'
import { QuestionTypeList } from './list'

export const QuestionTypePage: PageType = {
  path: 'question-types',
  label: 'Question Types',
  index: QuestionTypeList,
  create: QuestionTypeCreate,
  edit: QuestionTypeEdit,
  parent: 'product',
  withLayout: true,
}
