import { Injectable } from '@nestjs/common'
import ms from 'ms'

import { envConfig } from '~/configs'
import { TestimonialEntity } from '~/entities'

@Injectable()
export class TestimonialService {
  async getTestimonials() {
    return TestimonialEntity.find({ order: { sortOrder: 'ASC' }, cache: envConfig.isProd ? ms('1 day') : false })
  }
}
