/**
 * Represents a country object used in parcel shipping
 * Contains ISO codes and country name
 */
export type IParcelCountry = {
  /** Two-letter ISO country code (e.g., 'NL', 'DE') */
  iso_2: string

  /** Three-letter ISO country code (e.g., 'NLD', 'DEU') */
  iso_3: string

  /** Full country name */
  name: string
}
