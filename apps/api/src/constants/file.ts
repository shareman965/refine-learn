export enum FileUsedInType {
  PRODUCT_SKU = 'PRODUCT_SKU',
}

export const FileBasePathMapMap = {
  [FileUsedInType.PRODUCT_SKU]: 'sku' as const,
}

export enum FileProcessNameType {
  TRANSLATE = 'TRANSLATE',
  COPY = 'COPY',
  HIDE = 'HIDE',
}
