export enum SaleStatus {
  SUBMITTED = 'SUBMITTED',
  IN_TRANSIT = 'IN_TRANSIT',
  RECEIVED = 'RECEIVED',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED',
}

export enum SaleShippingLabelType {
  EMAIL = 'EMAIL',
  POST = 'POST',
}

export enum SalePaymentType {
  BANK_TRANSFER = 'BANK_TRANSFER',
  DONATION = 'DONATION',
  BULK_SETTLEMENT = 'BULK_SETTLEMENT',
}

export const SALE_PAYOUT_RETRIES = 3

export const SALE_PAYOUT_DELAY_MINUTES = 10

export const SALE_REMINDER_1_WAIT_DAYS = 7

export const SALE_REMINDER_2_WAIT_DAYS = 14

export const SUCCESSFUL_SALE_STATUSES = [SaleStatus.RECEIVED, SaleStatus.COMPLETED]
