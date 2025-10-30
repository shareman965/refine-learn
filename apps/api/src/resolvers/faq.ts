import { Args, Query, Resolver } from '@nestjs/graphql'

import { FaqsInput } from '~/dtos'
import { FaqEntity } from '~/entities'
import { FaqService } from '~/services'

@Resolver()
export class FaqResolver {
  constructor(private readonly service: FaqService) {}

  @Query(() => [FaqEntity])
  async getFaqs(@Args() { collection }: FaqsInput) {
    return this.service.findAll(collection)
  }
}
