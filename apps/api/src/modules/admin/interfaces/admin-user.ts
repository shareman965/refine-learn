export type AdminUserFrontendType = {
  id: string
  email: string
  name: string
  picture: string
  roles: string[]
  token: string
  expiresIn: Date
}

export type AdminUserJtwPayloadType = {
  sub: string
}
