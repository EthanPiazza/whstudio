// Règles du formulaire de contact, appliquées côté serveur (et reprises côté client).
import { expertises } from '../data/expertises';
import { servicesOf } from '../data/services';

export const serviceGroups = [
	...expertises.map((expertise) => ({
		label: expertise.name,
		options: servicesOf(expertise.slug).map((service) => ({ value: service.slug, label: service.name })),
	})),
	{ label: 'Autre', options: [{ value: 'autre', label: 'Autre ou je ne sais pas encore' }] },
];

export const budgets = ['Moins de 1 000 €', 'De 1 000 à 2 500 €', 'De 2 500 à 5 000 €', 'De 5 000 à 10 000 €', 'Plus de 10 000 €', 'Je ne sais pas encore'];

const serviceLabels = new Map(serviceGroups.flatMap((group) => group.options.map((option) => [option.value, option.label])));

export type ContactValues = {
	name: string;
	company: string;
	email: string;
	phone: string;
	services: string[];
	budget: string;
	message: string;
	privacy: boolean;
};

export type ContactField = keyof ContactValues;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const emptyContact: ContactValues = { name: '', company: '', email: '', phone: '', services: [], budget: '', message: '', privacy: false };

export const limits = { name: 100, company: 120, email: 254, phone: 30, message: 5000, messageMin: 20 };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()0-9 ./-]{6,30}$/;
const MIN_FILL_MS = 3000;

const text = (data: FormData, key: string) => String(data.get(key) ?? '').trim();

export const validateContact = (data: FormData, now = Date.now()) => {
	const values: ContactValues = {
		name: text(data, 'name').slice(0, limits.name),
		company: text(data, 'company').slice(0, limits.company),
		email: text(data, 'email').slice(0, limits.email),
		phone: text(data, 'phone').slice(0, limits.phone),
		services: data.getAll('services').map(String).filter((value) => serviceLabels.has(value)),
		budget: budgets.includes(text(data, 'budget')) ? text(data, 'budget') : '',
		message: text(data, 'message').slice(0, limits.message),
		privacy: data.get('privacy') === 'oui',
	};

	const errors: ContactErrors = {};
	if (values.name.length < 2) errors.name = 'Indiquez votre nom et votre prénom.';
	if (!values.email) errors.email = 'Indiquez votre adresse e-mail.';
	else if (!EMAIL.test(values.email)) errors.email = 'Vérifiez l’adresse e-mail : elle doit ressembler à nom@domaine.be.';
	if (values.phone && !PHONE.test(values.phone)) errors.phone = 'Vérifiez le numéro : chiffres, espaces et « + » uniquement.';
	if (!values.services.length) errors.services = 'Choisissez au moins une prestation, ou « Autre ou je ne sais pas encore ».';
	if (values.message.length < limits.messageMin) errors.message = `Décrivez votre projet en quelques phrases (${limits.messageMin} caractères minimum).`;
	if (!values.privacy) errors.privacy = 'Cochez cette case pour confirmer avoir lu la politique de confidentialité.';

	// Anti-spam : champ piège rempli (robot) ou envoi trop rapide après l'affichage.
	const trap = text(data, 'website') !== '';
	const started = Number(text(data, 'started'));
	const tooFast = !Number.isFinite(started) || now - started < MIN_FILL_MS;

	return { values, errors, trap, tooFast, started: Number.isFinite(started) && started > 0 ? started : now };
};

export const serviceLabel = (value: string) => serviceLabels.get(value) ?? value;
