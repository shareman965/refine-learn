import { sendcloudClientV2 } from '../client'
import { IParcelLabel } from '../interfaces'

export type IGetParcelLabelUrlResponse = {
  label: IParcelLabel
}

export const getParcelLabelUrls = async (parcelId: number | string): Promise<IGetParcelLabelUrlResponse> => {
  const { data } = await sendcloudClientV2.get(`/labels/${parcelId}`)
  return data
}
