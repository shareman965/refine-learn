import { sendcloudClientV2 } from '../client'

type IGetParcelReturnPortalResponse = {
  url: string
}

export const getParcelReturnPortal = async (parcelId: number | string): Promise<string> => {
  const { data } = await sendcloudClientV2.get<IGetParcelReturnPortalResponse>(`/parcels/${parcelId}/return_portal_url`)

  return data.url
}
