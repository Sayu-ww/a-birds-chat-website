type PrivacyRule = {
  title: string
  context: Array<{
    text: string[]
    list?: string[]
  }>
}

type Privacy = {
  header: {
    title: string
    lastUpdated: string
  }
  rules: PrivacyRule[]
}

export const PrivacyPolicy: Privacy = {
  header: {
    title: 'Privacy Policy',
    lastUpdated: 'Last Updated: 15.11.2025',
  },
  rules: [
    {
      title: 'Introduction',
      context: [
        {
          text: [
            'A-Birds Chat (“the App”) is a public communication application designed to help users create temporary private chats by connecting devices via QR codes.',
            'This Privacy Policy explains how information is handled when you use the App.',
          ],
        },
      ],
    },
    {
      title: 'No Account Registration',
      context: [
        {
          text: [
            'A-Birds Chat does not require users to create an account or provide personal information in order to use the App.',
            'Users can start communicating immediately without registration.',
          ],
        },
      ],
    },
    {
      title: 'No Personal Data Collection',
      context: [
        {
          text: [
            'A-Birds Chat does not collect, store, or process personal data. Specifically, the App:',
            'Messages are exchanged only between users who voluntarily connect via QR codes.',
          ],
          list: [
            'Does not collect names, email addresses, phone numbers, or identifiers',
            'Does not collect usage data or diagnostics',
            'Does not track users across apps or websites',
            'Does not use cookies or similar technologies',
            'Does not create user profiles',
          ],
        },
      ],
    },
    {
      title: 'No Analytics or Tracking',
      context: [
        {
          text: ['The App does not use analytics or tracking technologies. This includes:'],
          list: [
            'No Apple Analytics',
            'No third-party analytics SDKs',
            'No advertising identifiers',
            'No tracking for advertising purposes',
          ],
        },
      ],
    },
    {
      title: 'No Data Sharing',
      context: [
        {
          text: ['Because A-Birds Chat does not collect personal data, no data is shared with:'],
          list: ['Advertisers', 'Analytics providers', 'Third-party services', 'External partners'],
        },
      ],
    },
    {
      title: 'Data Security',
      context: [
        {
          text: [
            'A-Birds Chat is designed to minimize data handling.',
            'The App does not maintain user databases or long-term storage of personal information. Communication is initiated and controlled directly by users.',
          ],
        },
      ],
    },
    {
      title: 'Children’s Privacy',
      context: [
        {
          text: [
            'A-Birds Chat is intended for a general audience and is not specifically directed at children under the age of 13.',
            'The App does not knowingly collect personal information from children.',
          ],
        },
      ],
    },
    {
      title: 'Changes to This Privacy Policy',
      context: [
        {
          text: [
            'This Privacy Policy may be updated from time to time.',
            'Any changes will be published on this page.',
            'We encourage users to review the Privacy Policy periodically.',
          ],
        },
      ],
    },
    {
      title: 'Contact Us',
      context: [
        {
          text: ['If you have any questions about this Privacy Policy, you can contact us at:'],
        },
      ],
    },
  ],
}
