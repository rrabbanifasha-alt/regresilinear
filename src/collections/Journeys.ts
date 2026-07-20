import type { CollectionConfig } from 'payload'

export const Journeys: CollectionConfig = {
  slug: 'journeys',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'year', 'status', 'updatedAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'tagline',
      type: 'text',
      required: true,
      admin: {
        description: 'Short line shown on cards and hero overlays',
      },
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Engineering', value: 'engineering' },
        { label: 'Data & AI', value: 'data-ai' },
        { label: 'Leadership', value: 'leadership' },
        { label: 'Competition', value: 'competition' },
        { label: 'Learning', value: 'learning' },
        { label: 'Life', value: 'life' },
      ],
    },
    {
      name: 'year',
      type: 'text',
      required: true,
    },
    {
      name: 'location',
      type: 'text',
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
        description: 'Lower numbers appear first',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'coverVideo',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Optional hero/loop video (mp4/webm)',
      },
    },
    {
      name: 'externalUrl',
      type: 'text',
      admin: {
        description: 'GitHub, demo, or case study link',
      },
    },
    {
      name: 'techStack',
      type: 'array',
      labels: { singular: 'Tech', plural: 'Tech stack' },
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'chapters',
      type: 'array',
      labels: { singular: 'Chapter', plural: 'Chapters' },
      admin: {
        description: 'Story beats for this journey — scalable as the project grows',
      },
      fields: [
        {
          name: 'heading',
          type: 'text',
          required: true,
        },
        {
          name: 'body',
          type: 'richText',
          required: true,
        },
        {
          name: 'media',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'video',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
  ],
  versions: {
    drafts: true,
  },
}
