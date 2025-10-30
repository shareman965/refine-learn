import { QueryFields, RequestQueryBuilder } from '@dataui/crud-request'

export const handleFields = (query: RequestQueryBuilder, fields?: QueryFields) => {
  if (fields) {
    query.select(fields)
  }
  return query
}
