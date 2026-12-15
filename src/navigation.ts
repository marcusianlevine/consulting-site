import { getPermalink } from './utils/permalinks';

const socialLinks = [
  { ariaLabel: 'LinkedIn', icon: 'tabler:brand-linkedin', href: 'https://linkedin.com/in/marcuslevine' },
  { ariaLabel: 'Email', icon: 'tabler:mail', href: 'mailto:marcus@marcuslevine.com' },
];

export const headerData = {
  socialLinks,
  links: [
    { text: 'Services', href: getPermalink('/services') },
    { text: 'Pricing', href: getPermalink('/pricing') },
    { text: 'About', href: getPermalink('/about') },
    { text: 'Contact', href: getPermalink('/contact') },
  ],
  actions: [{ text: 'Book an AI Audit', href: 'https://cal.com/marcuslevine/ai-audit', target: '_blank' }],
};

export const footerData = {
  links: [
    {
      title: 'Work with me',
      links: [
        { text: 'Services', href: getPermalink('/services') },
        { text: 'Pricing', href: getPermalink('/pricing') },
        { text: 'Book an AI Audit', href: 'https://cal.com/marcuslevine/ai-audit' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { text: 'About', href: getPermalink('/about') },
        { text: 'Contact', href: getPermalink('/contact') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
    { text: 'Terms', href: getPermalink('/terms') },
  ],
  socialLinks,
  footNote: `© ${new Date().getFullYear()} Chanterelle Services LLC. All rights reserved.`,
};
