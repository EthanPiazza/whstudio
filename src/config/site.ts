/*
 * Informations de l'entreprise : source unique.
 * Une valeur inconnue reste `undefined` : elle est masquée ou signalée « À compléter ». Ne rien inventer.
 * Ce fichier est public : aucune clé API ni adresse privée.
 */
export type Social = { label: string; url: string };

export const site = {
	name: 'WH Studio',
	wordmark: 'WH Studio.',
	description: 'Agence digitale, créative et audiovisuelle : sites internet, photographie, drone et vidéo, marketing et communication.',
	legalName: 'Ethan Piazza' as string | undefined,
	legalForm: 'Indépendant en personne physique' as string | undefined,
	publisher: 'Ethan Piazza' as string | undefined,
	bce: '1045.640.402' as string | undefined,
	vat: 'BE 1045.640.402' as string | undefined,
	address: { street: 'Rue Basse Hollande 57', postalCode: '5032', city: 'Corroy-le-Château', country: 'Belgique' } as
		| { street: string; postalCode: string; city: string; country: string }
		| undefined,
	email: 'contact@whstudio.be' as string | undefined,
	phone: '+32 471 99 03 74' as string | undefined,
	socials: [] as Social[],
	area: {
		summary: 'Namur, Wallonie et Belgique',
		places: [
			{ type: 'City', name: 'Namur' },
			{ type: 'AdministrativeArea', name: 'Wallonie' },
			{ type: 'Country', name: 'Belgique' },
		],
	},
	host: {
		name: 'Cloudflare, Inc.' as string | undefined,
		address: '101 Townsend St, San Francisco, CA 94107, États-Unis' as string | undefined,
		contact: 'cloudflare.com' as string | undefined,
	},
	// Page de réservation Google Agenda (https://calendar.app.google/…). Vide = pas de lien.
	booking: {
		url: '',
		formats: [] as string[],
	},
};

const bookingHosts = new Set(['calendar.app.google', 'calendar.google.com']);

// Vérifié au build : une adresse invalide bloque la construction.
export const getBookingUrl = () => {
	if (!site.booking.url) return undefined;
	const url = new URL(site.booking.url);
	if (url.protocol !== 'https:' || !bookingHosts.has(url.hostname)) {
		throw new Error(`site.booking.url doit être une page Google Agenda en https (reçu : ${site.booking.url}).`);
	}
	return url.href;
};
