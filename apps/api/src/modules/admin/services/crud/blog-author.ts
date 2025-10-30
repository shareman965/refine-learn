import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { BlogAuthorEntity } from '~/entities'

export class CrudBlogAuthorService extends TypeOrmCrudService<BlogAuthorEntity> {
  constructor(
    @InjectRepository(BlogAuthorEntity)
    repo: Repository<BlogAuthorEntity>
  ) {
    super(repo)
  }
}
