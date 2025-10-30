export type IParcelCustomsInformationImporterOfRecord = {
  /** Name of IOR */
  name: string
  /** IOR company name */
  company_name?: string
  /** Address of IOR */
  address_1: string
  /** Additional address information */
  address_2?: string
  /** IOR house number */
  house_number: string
  /** IOR city */
  city: string
  /** IOR postal code */
  postal_code: string
  /** IOR country code (ISO 3166-1 alpha-2) */
  country_code: string
  /** State/province code (ISO-3166-2) */
  country_state?: string
  /** Phone number in E.164 format */
  telephone?: string
  /** Email address */
  email?: string
}
