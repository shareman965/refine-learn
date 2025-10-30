export enum ParcelDocumentType {
  AIR_WAYBILL = 'air-waybill',
  CN23 = 'cn23',
  CN23_DEFAULT = 'cn23-default',
  COMMERCIAL_INVOICE = 'commercial-invoice',
  CP71 = 'cp71',
  LABEL = 'label',
  QR = 'qr',
}

export enum ParcelDocumentFormat {
  PDF = 'application/pdf',
  ZPL = 'application/zpl',
  PNG = 'image/png',
}

export enum ParcelDocumentDPI {
  DPI_72 = 72,
  DPI_150 = 150,
  DPI_203 = 203,
  DPI_300 = 300,
  DPI_600 = 600,
}
