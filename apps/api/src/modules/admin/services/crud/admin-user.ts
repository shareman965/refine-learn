import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { AdminUserEntity } from '~/entities'

export class CrudAdminUserService extends TypeOrmCrudService<AdminUserEntity> {
  constructor(
    @InjectRepository(AdminUserEntity)
    repo: Repository<AdminUserEntity>
  ) {
    super(repo)
  }
}
