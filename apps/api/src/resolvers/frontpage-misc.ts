import { Query, Resolver } from '@nestjs/graphql'

import { FrontpageMiscEntity } from '~/entities'
import { FrontpageMiscService } from '~/services'

@Resolver()
export class FrontpageMiscResolver {
  constructor(private readonly service: FrontpageMiscService) {}

  @Query(() => FrontpageMiscEntity)
  async getFrontpageMisc() {
    return this.service.findOne()
  }
}
