import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { TestimonialEntity } from '~/entities'

export class CrudTestimonialService extends TypeOrmCrudService<TestimonialEntity> {
  constructor(@InjectRepository(TestimonialEntity) repo: Repository<TestimonialEntity>) {
    super(repo)
  }
}
