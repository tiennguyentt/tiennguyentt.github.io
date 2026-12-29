export const SITE = {
  title: 'Tien Nguyen',
  role: 'AI Product Lead',
  description:
    'Tien Nguyen leads product for AI platforms and AI agents at Green SM. She is based in Ho Chi Minh City, Vietnam, and is open to remote roles.',
  ogImage: '/og/portfolio.png',
} as const;

export const RESUME_PDF = '/Tien-Nguyen-CV.pdf' as const;
export const RESUME_PAGE = '/resume/' as const;

export const SOCIAL_LINKS = [
  { label: 'Email', href: 'mailto:tiennguyentthao@gmail.com', external: false },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/tiennguyenthithao/',
    external: true,
  },
  { label: 'GitHub', href: 'https://github.com/tiennguyentt', external: true },
] as const;

export const NAV_ITEMS = [
  { href: '/#work', label: 'Work' },
  { href: '/#experience', label: 'Experience' },
  { href: RESUME_PAGE, label: 'Resume' },
] as const;
