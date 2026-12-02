// Envoi des demandes de contact via Cloudflare Email Service (binding `EMAIL`, voir wrangler.jsonc). Aucun envoi n'est simulé.
import { CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } from 'astro:env/server';
import { env } from 'cloudflare:workers';
import { type ContactValues, serviceLabel } from './contact';

export type SendEmail = {
	send(message: { to: string; from: string | { email: string; name: string }; replyTo?: string; subject: string; text: string }): Promise<{ messageId: string }>;
};

const mailer = () => env.EMAIL;

export const isMailConfigured = () => Boolean(mailer() && CONTACT_TO_EMAIL && CONTACT_FROM_EMAIL);

export const sendContactEmail = async (values: ContactValues) => {
	const email = mailer();
	if (!email || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) return { ok: false as const, reason: 'not-configured' as const };

	const lines = [
		`Nom : ${values.name}`,
		`Entreprise : ${values.company || '—'}`,
		`E-mail : ${values.email}`,
		`Téléphone : ${values.phone || '—'}`,
		`Prestations : ${values.services.map(serviceLabel).join(', ')}`,
		`Budget : ${values.budget || '—'}`,
		'',
		values.message,
	];

	try {
		await email.send({
			to: CONTACT_TO_EMAIL,
			from: { email: CONTACT_FROM_EMAIL, name: 'Site WH Studio' },
			replyTo: values.email,
			subject: `Demande de projet — ${values.name}`,
			text: lines.join('\n'),
		});
		return { ok: true as const };
	} catch (error) {
		const code = (error as { code?: string }).code ?? 'inconnu';
		console.error(`[contact] Envoi impossible (${code})`, error);
		return { ok: false as const, reason: 'failed' as const };
	}
};

// Limite simple par adresse IP, en mémoire : propre à chaque instance de Worker, donc indicative.
const attempts = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;

export const allowAttempt = (key: string, now = Date.now()) => {
	const recent = (attempts.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
	if (recent.length >= MAX_ATTEMPTS) return false;
	recent.push(now);
	attempts.set(key, recent);
	return true;
};
