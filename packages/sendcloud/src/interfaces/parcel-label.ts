/**
 * Represents the label configuration for a parcel
 * @property label_printer - Printer used for label printing
 * @property normal_printer - Array of normal printers available
 */
export type IParcelLabel = {
  label_printer: string
  normal_printer: string[]
}
