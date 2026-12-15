import type { TermsOfUse as TermsOfUseType } from '@shared/types'

export const TermsOfUse: TermsOfUseType = {
  header: {
    title: 'Terms of Use',
    lastUpdated: 'Last Updated: 15.11.2025',
  },
  rules: [
    {
      title: 'Acceptance of Terms',
      context: [
        {
          text: [
            'By using A-Birds Chat (“the App”), you agree to these Terms of Use.',
            'If you do not agree with these terms, please do not use the App.',
          ],
        },
      ],
    },
    {
      title: 'Description of the Service',
      context: [
        {
          text: [
            'A-Birds Chat provides a simple way to create temporary private chats by connecting users via QR codes.',
            'The App is intended for short-term, casual communication.',
          ],
        },
      ],
    },
    {
      title: 'User Responsibilities',
      context: [
        {
          text: [
            'You are responsible for how you use the App and for any content you send or receive through it. You agree to use the App:',
          ],
          list: [
            'in a lawful manner',
            'respectfully toward other users',
            'without violating applicable laws or regulations',
          ],
        },
      ],
    },
    {
      title: 'Non-Commercial Use',
      context: [
        {
          text: [
            'A-Birds Chat is provided for personal and non-commercial use only.',
            'You agree not to use the App for commercial purposes, advertising, or promotional activities.',
          ],
        },
      ],
    },
    {
      title: 'Content Disclaimer',
      context: [
        {
          text: [
            'The App does not monitor, control, or moderate messages exchanged between users.',
            'All content shared through the App is created by users.',
            'A-Birds Chat is not responsible for the content, accuracy, or legality of messages or information exchanged between users.',
          ],
        },
      ],
    },
    {
      title: 'Limitation of Liability',
      context: [
        {
          text: [
            'To the maximum extent permitted by law, A-Birds Chat shall not be liable for any damages resulting from the use of the App or from content shared between users.',
            'Use of the App is at your own risk.',
          ],
        },
      ],
    },
    {
      title: 'Changes to These Terms',
      context: [
        {
          text: [
            'These Terms of Use may be updated from time to time.',
            'Any changes will be published on this page.',
          ],
        },
      ],
    },
    {
      title: 'Contact Information',
      context: [
        {
          text: ['If you have questions about these Terms of Use, you can contact us at:'],
        },
      ],
    },
  ],
}
