// Envoi des demandes de contact via l'API Resend (https://resend.com). Aucun envoi n'est simulé.
import { CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, RESEND_API_KEY } from 'astro:env/server';
import { type ContactValues, serviceLabel } from './contact';

export const isMailConfigured = () => Boolean(RESEND_API_KEY && CONTACT_TO_EMAIL && CONTACT_FROM_EMAIL);

export const sendContactEmail = async (values: ContactValues) => {
	if (!isMailConfigured()) return { ok: false as const, reason: 'not-configured' as const };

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
		const response = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
			body: JSON.stringify({
				from: CONTACT_FROM_EMAIL,
				to: [CONTACT_TO_EMAIL],
				reply_to: values.email,
				subject: `Demande de projet — ${values.name}`,
				text: lines.join('\n'),
			}),
			signal: AbortSignal.timeout(10_000),
		});
		if (!response.ok) {
			console.error(`[contact] Resend a répondu ${response.status}`);
			return { ok: false as const, reason: 'failed' as const };
		}
		return { ok: true as const };
	} catch (error) {
		console.error('[contact] Envoi impossible', error);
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
