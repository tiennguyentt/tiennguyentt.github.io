export const SITE = {
  title: 'Tien Nguyen',
  role: 'AI Product Lead',
  description:
    'Tien Nguyen, AI Product Lead. Lead Product Owner for AI platforms and agent orchestration at Green SM. Ho Chi Minh City, Vietnam. Open to remote roles.',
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
