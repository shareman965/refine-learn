import { Crud, CrudController } from '@dataui/crud'
import { Body, Controller, Get, Param, ParseUUIDPipe, Post, UseGuards } from '@nestjs/common'

import { ReportSalesDailyFlatEntity } from '~/entities'
import { AdminJwtAuthGuard } from '~admin/guards'
import { ReportService } from '~/services'
import { CrudReportService } from '~admin/services'

@UseGuards(AdminJwtAuthGuard)
@Crud({
  model: {
    type: ReportSalesDailyFlatEntity,
  },
  params: { id: { field: 'id', type: 'uuid', primary: true } },
})
@Controller('admin/report')
export class CrudReportController implements CrudController<ReportSalesDailyFlatEntity> {
  constructor(public service: CrudReportService) {}

  @Get('daily')
  async dailySales() {
    return this.service.dailySales()
  }
}
