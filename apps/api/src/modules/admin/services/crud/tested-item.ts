import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { TestedItemEntity } from '~/entities'

export class CrudTestedItemService extends TypeOrmCrudService<TestedItemEntity> {
  constructor(@InjectRepository(TestedItemEntity) repo: Repository<TestedItemEntity>) {
    super(repo)
  }
}
