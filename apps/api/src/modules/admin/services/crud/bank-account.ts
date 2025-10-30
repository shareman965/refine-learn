import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { BankAccountEntity } from '~/entities'

export class CrudBankAccountService extends TypeOrmCrudService<BankAccountEntity> {
  constructor(@InjectRepository(BankAccountEntity) repo: Repository<BankAccountEntity>) {
    super(repo)
  }
}
