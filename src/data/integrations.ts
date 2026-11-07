/*
 * Configuration des services externes : réservation d'appel et envoi du formulaire de contact.
 *
 * Tout ce qui figure ici est inclus dans le site public. N'y placer que des adresses publiques :
 * jamais de clé API, de mot de passe ni d'adresse e-mail privée.
 */

export const booking = {
	// URL publique de la page de réservation Google Agenda (« planning des rendez-vous »),
	// par exemple https://calendar.app.google/…  Tant qu'elle est vide, aucun bouton de réservation n'est affiché.
	url: '',
	// Formats réellement proposés dans Google Agenda, par exemple ['Visioconférence', 'Téléphone'].
	formats: [] as string[],
};

export const contactForm = {
	// Adresse HTTPS (ou chemin du site, ex. '/api/contact') qui reçoit le formulaire en POST.
	// Tant qu'elle est vide, le formulaire est affiché mais désactivé : aucun message ne peut être envoyé.
	endpoint: '',
};

const bookingHosts = new Set(['calendar.app.google', 'calendar.google.com']);

// Les vérifications ont lieu au build : une adresse mal saisie bloque la construction au lieu de publier un lien cassé.
export const getBookingUrl = () => {
	if (!booking.url) return undefined;
	const url = new URL(booking.url);
	if (url.protocol !== 'https:' || !bookingHosts.has(url.hostname)) {
		throw new Error(`booking.url doit être une page Google Agenda en https (reçu : ${booking.url}).`);
	}
	return url.href;
};

export const getContactEndpoint = () => {
	const { endpoint } = contactForm;
	if (!endpoint) return undefined;
	if (!endpoint.startsWith('/') && new URL(endpoint).protocol !== 'https:') {
		throw new Error(`contactForm.endpoint doit commencer par https:// ou / (reçu : ${endpoint}).`);
	}
	return endpoint;
};
