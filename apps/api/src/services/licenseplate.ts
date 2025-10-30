import { InjectQueue } from '@nestjs/bullmq'
import { Injectable } from '@nestjs/common'

import { LicensePlateDeviceEntity } from '~/entities'
import { CrudLicensePlateService } from '~admin/services'

@Injectable()
export class LicensePlateService {}
