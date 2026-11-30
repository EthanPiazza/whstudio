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
	legalName: undefined as string | undefined,
	legalForm: undefined as string | undefined,
	publisher: undefined as string | undefined,
	bce: undefined as string | undefined,
	vat: undefined as string | undefined,
	address: undefined as { street: string; postalCode: string; city: string; country: string } | undefined,
	email: undefined as string | undefined,
	phone: undefined as string | undefined,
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
		name: undefined as string | undefined,
		address: undefined as string | undefined,
		contact: undefined as string | undefined,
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
