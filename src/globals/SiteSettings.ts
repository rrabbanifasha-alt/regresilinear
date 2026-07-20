import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      required: true,
      defaultValue: 'RAFHAN',
    },
    {
      name: 'fullName',
      type: 'text',
      required: true,
      defaultValue: 'Rafhan Mazaya Fathurrahman',
    },
    {
      name: 'headline',
      type: 'text',
      required: true,
      defaultValue: 'Every project is a journey.',
    },
    {
      name: 'subheadline',
      type: 'textarea',
      required: true,
      defaultValue:
        'Telecommunications Engineering · AIoT · Data · Leadership — chapters from Telkom University to the world.',
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'about',
      type: 'richText',
    },
    {
      name: 'email',
      type: 'email',
    },
    {
      name: 'linkedin',
      type: 'text',
      defaultValue: 'https://id.linkedin.com/in/rafhan-mazaya-fathurrahman-1183a7229',
    },
    {
      name: 'github',
      type: 'text',
    },
    {
      name: 'roleLine',
      type: 'text',
      defaultValue: 'President · HMTT Telco Tel-U',
    },
  ],
}
