import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { PreOrderEntity } from '~/entities'

export class CrudPreOrderService extends TypeOrmCrudService<PreOrderEntity> {
  constructor(@InjectRepository(PreOrderEntity) repo: Repository<PreOrderEntity>) {
    super(repo)
  }
}
