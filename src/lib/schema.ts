// Données structurées schema.org. Seules les informations réellement connues sont publiées.
import { site } from '../config/site';

const clean = <T extends Record<string, unknown>>(object: T) =>
	Object.fromEntries(Object.entries(object).filter(([, value]) => value !== undefined && !(Array.isArray(value) && !value.length)));

const areaServed = site.area.places.map(({ type, name }) => ({ '@type': type, name }));

export const organizationSchema = (base: URL) =>
	clean({
		'@context': 'https://schema.org',
		'@type': 'ProfessionalService',
		'@id': new URL('/#organisation', base).href,
		name: site.name,
		description: site.description,
		url: base.href,
		logo: new URL('/apple-touch-icon.png', base).href,
		email: site.email,
		telephone: site.phone,
		vatID: site.vat,
		areaServed,
		sameAs: site.socials.map(({ url }) => url),
		address: site.address && {
			'@type': 'PostalAddress',
			streetAddress: site.address.street,
			postalCode: site.address.postalCode,
			addressLocality: site.address.city,
			addressCountry: site.address.country,
		},
	});

export const serviceSchema = (base: URL, path: string, name: string, description: string, category: string, price?: { min: number; max: number }) => ({
	'@context': 'https://schema.org',
	'@type': 'Service',
	name,
	description,
	serviceType: category,
	url: new URL(path, base).href,
	areaServed,
	provider: { '@id': new URL('/#organisation', base).href },
	...(price && { offers: { '@type': 'AggregateOffer', priceCurrency: 'EUR', lowPrice: price.min, highPrice: price.max } }),
});

export const breadcrumbSchema = (base: URL, items: { name: string; href: string }[]) => ({
	'@context': 'https://schema.org',
	'@type': 'BreadcrumbList',
	itemListElement: items.map(({ name, href }, index) => ({
		'@type': 'ListItem',
		position: index + 1,
		name,
		item: new URL(href, base).href,
	})),
});

export const faqSchema = (faq: { question: string; answer: string }[]) => ({
	'@context': 'https://schema.org',
	'@type': 'FAQPage',
	mainEntity: faq.map(({ question, answer }) => ({
		'@type': 'Question',
		name: question,
		acceptedAnswer: { '@type': 'Answer', text: answer },
	})),
});
