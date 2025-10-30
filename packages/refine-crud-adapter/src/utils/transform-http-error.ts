import { HttpError } from '@refinedev/core'

export const transformHttpError = (error: any): HttpError => {
  return {
    statusCode: error.statusCode,
    message: error.response.data.message,
    errors: error.response.data.errors,
  }
}
