/**
 * Represents a divided address structure for a parcel
 * Contains separate fields for street and house number
 */
export type IParcelAddressDivided = {
  /** Street name without house number */
  street: string

  /** House number as a string to support additions (e.g.,
  street + house number) */
  house_number: string
}
