import { RequestQueryBuilder, QueryJoin, QueryJoinArr } from '@dataui/crud-request'

export const handleJoin = (
  query: RequestQueryBuilder,
  join?: QueryJoin | QueryJoinArr | (QueryJoin | QueryJoinArr)[]
) => {
  if (join) {
    query.setJoin(join)
  }
  return query
}
