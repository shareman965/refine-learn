export const getSendCloudParcelUrl = (parcelId: string) => {
  return `https://app.sendcloud.com/v2/shipping/${parcelId}/details`
}
