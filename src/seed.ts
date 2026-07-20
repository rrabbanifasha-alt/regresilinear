import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload } from 'payload'

import config from './payload.config'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

function richText(paragraphs: string[]) {
  return {
    root: {
      type: 'root',
      format: '' as const,
      indent: 0,
      version: 1,
      children: paragraphs.map((text) => ({
        type: 'paragraph',
        format: '' as const,
        indent: 0,
        version: 1,
        children: [
          {
            type: 'text',
            text,
            detail: 0,
            format: 0,
            mode: 'normal' as const,
            style: '',
            version: 1,
          },
        ],
        direction: 'ltr' as const,
      })),
      direction: 'ltr' as const,
    },
  }
}

async function seed() {
  const payload = await getPayload({ config })

  const email = process.env.SEED_ADMIN_EMAIL || 'admin@rafhan.dev'
  const password = process.env.SEED_ADMIN_PASSWORD || 'ChangeMe123!'

  const existingUsers = await payload.find({
    collection: 'users',
    where: { email: { equals: email } },
    limit: 1,
  })

  if (!existingUsers.docs.length) {
    await payload.create({
      collection: 'users',
      data: { email, password },
    })
    payload.logger.info(`Created admin user ${email}`)
  }

  const heroPath = path.resolve(__dirname, '../public/hero-journey.png')
  let coverId: number | string | undefined

  if (fs.existsSync(heroPath)) {
    const buffer = fs.readFileSync(heroPath)
    const media = await payload.create({
      collection: 'media',
      data: { alt: 'Open landscape — life as a journey' },
      file: {
        data: buffer,
        mimetype: 'image/png',
        name: 'hero-journey.png',
        size: buffer.length,
      },
    })
    coverId = media.id
  }

  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteName: 'RAFHAN',
      fullName: 'Rafhan Mazaya Fathurrahman',
      headline: 'Every project is a journey.',
      subheadline:
        'Telecommunications Engineering · AIoT · Data · Leadership — chapters from Telkom University to the world.',
      roleLine: 'President · HMTT Telco Tel-U',
      linkedin: 'https://id.linkedin.com/in/rafhan-mazaya-fathurrahman-1183a7229',
      email: email,
      heroImage: coverId,
      about: richText([
        'I study Telecommunications Engineering at Telkom University and serve as President of HMTT Telco Tel-U, leading staff across ministries and departments.',
        'Along the way: 1st Runner-Up at UNIIC Hackathon in Uzbekistan (AIoT aquaculture), Top 3 at DataQuest DSI with an XGBoost scoring pipeline, NSYSU Summer School in Taiwan, and BNSP Junior Web Developer certification.',
        'This portfolio stores each chapter — text, images, and video — so the story can keep growing.',
      ]),
    },
  })

  const journeys = [
    {
      title: 'Linear Regression',
      slug: 'regresilinear',
      tagline: 'The gym without walls — for learning how lines find meaning in data.',
      summary:
        'An interactive learning tool for simple linear regression: inputs, equations, and intuition. One of the earliest technical journeys — proof that a portfolio chapter can be a calculator as much as a competition.',
      category: 'learning' as const,
      year: '2023',
      location: 'Telkom University',
      order: 10,
      featured: true,
      externalUrl: '',
      techStack: [{ label: 'Next.js' }, { label: 'React' }, { label: 'Mathematics' }],
      chapters: [
        {
          heading: 'Why this journey matters',
          body: richText([
            'Before hackathons and production pipelines, there was the craft of understanding a line through points — slope, intercept, residual, and the story data tells when you listen with equations.',
            'Regresilinear lives on as a chapter because every data journey starts somewhere small and honest.',
          ]),
        },
        {
          heading: 'What you can explore',
          body: richText([
            'Feed observations, watch the fit form, and read the formulas that turn curiosity into competence. The legacy app source is preserved under legacy/regresilinear-src.',
          ]),
        },
      ],
    },
    {
      title: 'UNIIC Aquaculture AIoT',
      slug: 'uniic-uzbekistan',
      tagline: 'Prototype that crossed borders — Flutter, Firebase, ESP32.',
      summary:
        '1st Runner-Up at the International Young Innovate Hackathon 2025 in Tashkent. An AIoT aquaculture system bridging sensors, mobile experience, and real-world farming needs.',
      category: 'competition' as const,
      year: '2025',
      location: 'Tashkent, Uzbekistan',
      order: 1,
      featured: true,
      techStack: [
        { label: 'Flutter' },
        { label: 'Firebase' },
        { label: 'ESP32' },
        { label: 'AIoT' },
      ],
      chapters: [
        {
          heading: 'The challenge',
          body: richText([
            'Build something that matters under pressure — sensing, alerting, and controlling aquaculture conditions with a stack that can ship fast and demo clearly.',
          ]),
        },
        {
          heading: 'The outcome',
          body: richText([
            '1st Runner-Up on an international stage — a reminder that engineering journeys are also human journeys: teams, nights, and belief.',
          ]),
        },
      ],
    },
    {
      title: 'DataQuest DSI',
      slug: 'dataquest-dsi',
      tagline: 'Ranking risk with XGBoost — Top 3 at Gojek HQ.',
      summary:
        'End-to-end scoring pipeline with behavioral features and rigorous evaluation. Trained XGBoost models with strong AUC and lift in the top decile.',
      category: 'data-ai' as const,
      year: '2025',
      location: 'Jakarta',
      order: 2,
      featured: true,
      techStack: [{ label: 'Python' }, { label: 'XGBoost' }, { label: 'Feature Engineering' }],
      chapters: [
        {
          heading: 'Pipeline as narrative',
          body: richText([
            'From raw behavior to ranked outcomes — stabilizing feature importance, measuring lift, and translating model quality into a targeted business story.',
          ]),
        },
      ],
    },
    {
      title: 'Petani Pintar',
      slug: 'petani-pintar',
      tagline: 'IoT for fields — control devices, mitigate rice pests.',
      summary:
        'Web platform for agricultural IoT control and pest mitigation, developed for the 2023/2024 scientific paper competition.',
      category: 'engineering' as const,
      year: '2024',
      location: 'Indonesia',
      order: 3,
      techStack: [{ label: 'IoT' }, { label: 'Web' }, { label: 'Agriculture' }],
      chapters: [
        {
          heading: 'From soil to screen',
          body: richText([
            'Connecting farmers to device state and pest signals — a journey where telecoms, hardware, and interface meet in the field.',
          ]),
        },
      ],
    },
    {
      title: 'HMTT Telco Leadership',
      slug: 'hmtt-telco',
      tagline: '165 staff · 5 ministries · one organization in motion.',
      summary:
        'Presidency of HMTT Telco Tel-U — cross-functional leadership, academic programs, and professional growth for Telecommunications Engineering students.',
      category: 'leadership' as const,
      year: '2025',
      location: 'Telkom University',
      order: 4,
      techStack: [{ label: 'Leadership' }, { label: 'Operations' }, { label: 'Community' }],
      chapters: [
        {
          heading: 'Leading the network',
          body: richText([
            'Coordination is its own engineering problem — clarity, cadence, and care for people. This chapter is still being written.',
          ]),
        },
      ],
    },
  ]

  for (const journey of journeys) {
    const existing = await payload.find({
      collection: 'journeys',
      where: { slug: { equals: journey.slug } },
      limit: 1,
    })

    const data = {
      ...journey,
      coverImage: coverId!,
      _status: 'published' as const,
    }

    if (!coverId) {
      payload.logger.error('Hero image missing — cannot seed journeys without cover media.')
      break
    }

    if (existing.docs.length) {
      await payload.update({
        collection: 'journeys',
        id: existing.docs[0].id,
        data,
      })
    } else {
      await payload.create({
        collection: 'journeys',
        data,
      })
    }
    payload.logger.info(`Upserted journey: ${journey.slug}`)
  }

  payload.logger.info('Seed complete.')
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
