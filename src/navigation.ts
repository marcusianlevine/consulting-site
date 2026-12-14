import { getPermalink } from './utils/permalinks';

export const headerData = {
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
  secondaryLinks: [],
  socialLinks: [{ ariaLabel: 'LinkedIn', icon: 'tabler:brand-linkedin', href: 'https://linkedin.com/in/marcuslevine' }, { ariaLabel: 'Email', icon: 'tabler:mail', href: 'mailto:marcus@marcuslevine.com' }],
  footNote: `© ${new Date().getFullYear()} Marcus Levine. All rights reserved.`,
};
