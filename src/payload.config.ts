import { postgresAdapter } from '@payloadcms/db-postgres'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Journeys } from './collections/Journeys'
import { Media } from './collections/Media'
import { Users } from './collections/Users'
import { SiteSettings } from './globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const databaseUrl = process.env.DATABASE_URL || ''
const useSqlite =
  process.env.USE_SQLITE === 'true' ||
  databaseUrl.startsWith('file:') ||
  databaseUrl.endsWith('.db')

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: ' · Rafhan Journeys',
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Journeys],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: useSqlite
    ? sqliteAdapter({
        client: {
          url: databaseUrl.startsWith('file:')
            ? databaseUrl
            : `file:${path.resolve(dirname, '../rafhan.db')}`,
        },
      })
    : postgresAdapter({
        pool: {
          connectionString: databaseUrl,
        },
      }),
  sharp,
  plugins: [],
})
