import { DeleteObjectCommand } from '@aws-sdk/client-s3'
import { env } from '@/env'
import { r2 } from './client'

export async function deleteFileFromStorage(key: string) {
  await r2.send(
    new DeleteObjectCommand({ Bucket: env.CLOUDFLARE_BUCKET, Key: key })
  )
}
