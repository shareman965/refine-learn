export enum ParcelPrinter {
  LABEL = 'label_printer',
  NORMAL = 'normal_printer',
}

/**
 * The position of the label on an A4 page.
 * TOP_LEFT (0) - Top left position
 * TOP_RIGHT (1) - Top right position
 * BOTTOM_LEFT (2) - Bottom left position
 * BOTTOM_RIGHT (3) - Bottom right position
 */
export enum ParcelPrinterStartFrom {
  TOP_LEFT = 0,
  TOP_RIGHT = 1,
  BOTTOM_LEFT = 2,
  BOTTOM_RIGHT = 3,
}
