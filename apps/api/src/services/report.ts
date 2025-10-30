import * as process from 'node:process'

require('dotenv').config()
import axios from 'axios'
import csv = require('csv-parser')

import { Injectable } from '@nestjs/common'
import { Cron } from '@nestjs/schedule'
import { endOfDay, format } from 'date-fns'
import { groupBy } from 'lodash'
import { In, IsNull, LessThanOrEqual } from 'typeorm'
import { ReportSalesDailyFlatEntity, ReportSalesHistoricFlatEntity } from '~/entities'
import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity'

let lastCleanedDate: string | null = null

@Injectable()
export class ReportService {
  /**
   * Cron job that runs every 15 minutes to generate daily sales report
   */
  @Cron('*/15 * * * *')
  async dailySales(runDate = new Date()) {
    const now = new Date(runDate)
    const currentDateStr = now.toISOString().slice(0, 10)

    await this.fetchAndProcessCSV(process.env.SALE_REPORT_DAILY_URL)

    // If it's between 00:00 and 00:15 and not cleaned yet today
    if (now.getHours() === 0 && now.getMinutes() < 15 && lastCleanedDate !== currentDateStr) {
      console.log('Cleaning table for new day:', currentDateStr)
      await this.dailySalesToHistoricSales()
      lastCleanedDate = currentDateStr
    }
  }

  /**
   * Move processed daily sales to historic sales
   */
  async dailySalesToHistoricSales() {
    const dailySales = await ReportSalesDailyFlatEntity.getRepository().find()

    if (dailySales.length === 0) {
      console.log('No daily sales to move to historic sales.')
      return
    }

    for (const sale of dailySales) {
      const { id, ...rest } = sale
      await ReportSalesHistoricFlatEntity.getRepository().upsert(rest, ['order_guid'])
    }

    await ReportSalesDailyFlatEntity.getRepository().clear()
  }

  /**
   *
   * @param url
   * @private
   */
  private async fetchAndProcessCSV(url: string): Promise<void> {
    const response = await axios.get(url, {
      responseType: 'stream',
    })

    const csvData = response.data
    return this.processCSVData(csvData)
  }

  /**
   * Process the CSV data and save it to the database
   */
  private async processCSVData(csvStream: NodeJS.ReadableStream): Promise<void> {
    const rows: QueryDeepPartialEntity<ReportSalesDailyFlatEntity>[] = []

    await new Promise<void>((resolve, reject) => {
      csvStream
        .pipe(
          csv({
            separator: ',',
            mapHeaders: ({ header }) => header?.trim(),
            mapValues: ({ value }) => (typeof value === 'string' ? value.trim() : value),
          })
        )
        .on('data', (row: Record<string, string>) => {
          rows.push(this.mapRow(row))
        })
        .on('end', () => resolve())
        .on('error', (err: Error) => reject(err))
    })

    const BATCH = 500
    for (let i = 0; i < rows.length; i += BATCH) {
      const chunk = rows.slice(i, i + BATCH)
      await ReportSalesDailyFlatEntity.getRepository().upsert(chunk, ['order_guid'])
    }
  }

  /**
   *
   * @param row
   * @private
   */
  private mapRow(row: Record<string, string>): QueryDeepPartialEntity<ReportSalesDailyFlatEntity> {
    return {
      order_guid: row.order_guid,
      order_id: row.order_id,
      reference_num: this.nullIfEmpty(row.reference_num),
      created_on: this.parseEuDate(row.created_on),
      fetched_on: this.parseEuDate(row.fetched_on),
      external_reference: this.nullIfEmpty(row.external_reference),
      country: this.nullIfEmpty(row.country),
      country_code: this.nullIfEmpty(row.country_code),
      sale_channel: this.nullIfEmpty(row.sale_channel),
      sale_channel_subsource: this.nullIfEmpty(row.sale_channel_subsource),
      currency: this.nullIfEmpty(row.currency),
      postage_cost: this.parseDecimalNum(row.postage_cost),
      subtotal: this.parseDecimalNum(row.subtotal),
      postage_cost_ex_tax: this.parseDecimalNum(row.postage_cost_ex_tax),
      shipping_tax_percentage: this.parseDecimalNum(row.shipping_tax_percentage),
      total: this.parseDecimalNum(row.total),
      tax_amount: this.parseDecimalNum(row.tax_amount),
      payment_method: this.nullIfEmpty(row.payment_method),
      shipping_method: this.nullIfEmpty(row.shipping_method),
    }
  }

  /**
   *
   * @param v
   * @private
   */
  private nullIfEmpty(v?: string | null): string | null {
    if (v === undefined || v === null) return null
    const s = String(v).trim()
    return s === '' ? null : s
  }

  /**
   *
   * @param v
   * @private
   */
  private parseBool(v?: string | null): boolean | null {
    const s = this.nullIfEmpty(v)
    if (s === null) return null
    return /^true$/i.test(s)
  }

  /**
   *
   * @param v
   * @private
   */
  private parseDecimalNum(v?: string | null): number | null {
    const s = this.nullIfEmpty(v)
    if (s === null) return null
    const normalized = s.replace(',', '.')
    const n = Number(normalized)
    return Number.isFinite(n) ? n : null
  }

  /**
   *
   * @param v
   * @private
   */
  private parseEuDate(v?: string | null): Date | null {
    const s = this.nullIfEmpty(v)
    if (s === null) return null
    const m = /^(\d{2})\/(\d{2})\/(\d{4})[ T](\d{2}):(\d{2}):(\d{2})$/.exec(s)
    if (!m) return null
    const [, dd, mm, yyyy, HH, MM, SS] = m.map(Number) as unknown as number[]
    return new Date(yyyy, mm - 1, dd, HH, MM, SS)
  }
}
