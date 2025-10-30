import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { WarehouseEntity } from '~/entities'

export class CrudWareHouseService extends TypeOrmCrudService<WarehouseEntity> {
  constructor(@InjectRepository(WarehouseEntity) repo: Repository<WarehouseEntity>) {
    super(repo)
  }
}
