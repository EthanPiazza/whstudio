import { expertises } from './expertises';

export const expertiseNav = expertises.map(({ slug, index, navLabel }) => ({ index, label: navLabel, href: `/${slug}/` }));

export const agencyNav = [
	{ label: 'Réalisations', href: '/realisations/' },
	{ label: 'À propos', href: '/a-propos/' },
	{ label: 'Contact', href: '/contact/' },
];

export const legalNav = [
	{ label: 'Mentions légales', href: '/mentions-legales/' },
	{ label: 'Politique de confidentialité', href: '/politique-de-confidentialite/' },
];

export const isCurrent = (pathname: string, href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
