import { sendcloudClientV2 } from '../client'
import { IParcelTrackingResponse } from '../interfaces'

export const getParcelTracking = async (parcelNumber: string): Promise<IParcelTrackingResponse> => {
  const { data } = await sendcloudClientV2.get(`/tracking/${parcelNumber}`)
  return data
}
