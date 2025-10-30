import { sendcloudClientV2 } from '../client'
import { IParcelObject } from '../interfaces'

export const getParcel = async (id: number | string): Promise<IParcelObject> => {
  const { data } = await sendcloudClientV2.get(`/parcels/${id}`)
  return data.parcel
}
