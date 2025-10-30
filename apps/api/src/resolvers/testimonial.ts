import { Query, Resolver } from '@nestjs/graphql'

import { TestimonialEntity } from '~/entities'
import { TestimonialService } from '~/services'

@Resolver()
export class TestimonialResolver {
  constructor(private readonly service: TestimonialService) {}

  @Query(() => [TestimonialEntity])
  async getTestimonials() {
    return this.service.getTestimonials()
  }
}
