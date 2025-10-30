import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { SettingEntity } from '~/entities'

export class CrudSettingService extends TypeOrmCrudService<SettingEntity> {
  constructor(@InjectRepository(SettingEntity) repo: Repository<SettingEntity>) {
    super(repo)
  }
}
