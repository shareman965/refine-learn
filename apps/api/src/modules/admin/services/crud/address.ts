import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { AddressEntity } from '~/entities'

export class CrudAddressService extends TypeOrmCrudService<AddressEntity> {
  constructor(@InjectRepository(AddressEntity) repo: Repository<AddressEntity>) {
    super(repo)
  }
}
