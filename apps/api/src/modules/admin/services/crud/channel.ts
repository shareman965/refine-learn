import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { ChannelEntity } from '~/entities'

export class CrudChannelService extends TypeOrmCrudService<ChannelEntity> {
  constructor(@InjectRepository(ChannelEntity) repo: Repository<ChannelEntity>) {
    super(repo)
  }
}
