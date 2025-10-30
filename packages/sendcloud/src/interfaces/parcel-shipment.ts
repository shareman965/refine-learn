/**
 * Represents a shipping method for a parcel in the SendCloud system
 * @property id - Unique identifier for the shipping method
 * @property name - Display name of the shipping method
 */
export type IParcelShipment = {
  /** ID of shipping method */
  id: number

  /** Name of shipping method */
  name?: string
}
