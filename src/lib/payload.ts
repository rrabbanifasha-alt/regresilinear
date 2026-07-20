import { getPayload } from 'payload'
import config from '@payload-config'

export async function getPayloadClient() {
  return getPayload({ config })
}

export function mediaUrl(file?: { url?: string | null } | number | null): string | null {
  if (!file || typeof file === 'number') return null
  if (!file.url) return null
  // Keep same-origin paths relative so next/image does not fetch localhost as a remote URL
  if (file.url.startsWith('http')) {
    try {
      const parsed = new URL(file.url)
      const server = process.env.NEXT_PUBLIC_SERVER_URL
      if (server && parsed.origin === new URL(server).origin) {
        return `${parsed.pathname}${parsed.search}`
      }
    } catch {
      /* fall through */
    }
    return file.url
  }
  return file.url.startsWith('/') ? file.url : `/${file.url}`
}
