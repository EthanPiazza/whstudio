/*
 * Simulateurs (sections WhyOnline et Referencement), utilisés au rendu et dans le navigateur.
 * Les valeurs initiales sont des hypothèses arbitraires : les modifier ici.
 */
import { formatDecimal, formatEuro, formatInteger } from './format';

export type ParamFormat = 'count' | 'minutes' | 'percent' | 'euro';

export type SimulatorParam = {
	name: string;
	label: string;
	hint: string;
	min: number;
	max: number;
	step: number;
	value: number;
	format: ParamFormat;
};

export const formatParam = (value: number, format: ParamFormat) => {
	if (format === 'minutes') return `${formatInteger(value)} min`;
	if (format === 'percent') return `${formatInteger(value)} %`;
	if (format === 'euro') return formatEuro(value);
	return formatInteger(value);
};

// Lecture d'un paramètre par son nom (valeur initiale au rendu, curseur dans le navigateur).
export type Values = (name: string) => number;

export const initialValues = (params: SimulatorParam[]): Values => (name) => params.find((param) => param.name === name)?.value ?? 0;

export const fillPercent = (value: number, min: number, max: number) => `${((value - min) / (max - min)) * 100}%`;

/* Temps gagné */
export const WORKING_DAYS = 22;

export const timeParameters: SimulatorParam[] = [
	{ name: 'requests', label: 'Demandes répétitives par jour', hint: 'Horaires, tarifs, disponibilités…', min: 1, max: 30, step: 1, value: 8, format: 'count' },
	{ name: 'minutes', label: 'Durée moyenne par demande', hint: 'Appel, message ou réponse au comptoir', min: 1, max: 10, step: 1, value: 3, format: 'minutes' },
	{ name: 'share', label: 'Part des demandes potentiellement évitées', hint: 'Grâce aux informations disponibles en ligne', min: 0, max: 100, step: 5, value: 50, format: 'percent' },
];

export const estimateTime = (value: Values) => {
	const perDay = (value('requests') * value('minutes') * value('share')) / 100;
	return { perDay, perMonth: (perDay * WORKING_DAYS) / 60 };
};

// Une valeur faible mais non nulle ne doit pas s'afficher « 0 ».
export const formatHours = (hours: number) => (hours > 0 && hours < 0.05 ? '< 0,1' : formatDecimal(hours));

/* Fidélisation */
export const loyaltyParameters: SimulatorParam[] = [
	{ name: 'scans', label: 'Clients qui scannent le QR code', hint: 'Par mois, selon votre fréquentation', min: 10, max: 1000, step: 10, value: 200, format: 'count' },
	{ name: 'returnRate', label: 'Part hypothétique de clients qui reviennent', hint: 'Grâce au coupon, sur la même période', min: 0, max: 100, step: 5, value: 20, format: 'percent' },
	{ name: 'margin', label: 'Marge moyenne par nouvelle commande', hint: 'Avant coût de la boisson offerte', min: 1, max: 20, step: 0.5, value: 6, format: 'euro' },
];

export const estimateLoyalty = (value: Values) => {
	const visits = Math.round((value('scans') * value('returnRate')) / 100);
	return { visits, grossMargin: visits * value('margin') };
};

/* Navigateur : synchronise curseurs, libellés et résultat. */
export const bindSimulator = (selector: string, render: (value: Values) => void) => {
	const root = document.querySelector<HTMLElement>(selector);
	if (!root) return;

	const inputs = [...root.querySelectorAll<HTMLInputElement>('input[type="range"]')];
	const update = () => {
		inputs.forEach((input) => {
			const text = formatParam(Number(input.value), input.dataset.format as ParamFormat);
			input.setAttribute('aria-valuetext', text);
			input.style.setProperty('--fill', fillPercent(Number(input.value), Number(input.min), Number(input.max)));
			const output = root.querySelector<HTMLOutputElement>(`#${input.id}-value`);
			if (output) output.value = text;
		});
		render((name) => Number(inputs.find((input) => input.name === name)?.value ?? 0));
	};

	inputs.forEach((input) => input.addEventListener('input', update));
	// Le navigateur peut avoir conservé des valeurs modifiées (retour arrière).
	update();
};
