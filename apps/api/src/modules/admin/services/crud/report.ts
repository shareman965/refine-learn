import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { BadRequestException, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { ReportSalesDailyFlatEntity } from '~/entities'
import { ReportService } from '~/services'

export class CrudReportService extends TypeOrmCrudService<ReportSalesDailyFlatEntity> {
  constructor(
    @InjectRepository(ReportSalesDailyFlatEntity) repo: Repository<ReportSalesDailyFlatEntity>,
    private readonly reportService: ReportService
  ) {
    super(repo)
  }

  async dailySales() {
    await this.reportService.dailySales()
  }
}
