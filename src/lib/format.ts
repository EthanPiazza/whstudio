const integer = new Intl.NumberFormat('fr-BE', { maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat('fr-BE', { maximumFractionDigits: 1 });
const euroCents = new Intl.NumberFormat('fr-BE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 });
const euroRounded = new Intl.NumberFormat('fr-BE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

export const formatInteger = (value: number) => integer.format(value);
export const formatDecimal = (value: number) => decimal.format(value);
export const formatEuro = (value: number) => euroCents.format(value);
export const formatEuroRounded = (value: number) => euroRounded.format(value);

// Espaces insécables : le montant et « € » restent sur la même ligne.
export const formatPrice = (price: number) => `${price.toLocaleString('fr-BE').replace(/\s/g, ' ')} €`;

// ['Menu', 'Réservation'] → « Menu, réservation »
export const toSentence = (items: string[], separator = ', ') =>
	items.map((item, index) => (index ? item.toLowerCase() : item)).join(separator);

// { min: 590, max: 2500, unit: 'par mois' } → « De 590 à 2 500 € par mois » (espaces insécables)
const amount = (value: number) => value.toLocaleString('fr-BE').replace(/\s/g, '\u00a0');
export const formatPriceRange = ({ min, max, unit }: { min: number; max: number; unit?: string }) =>
	`De ${amount(min)} à ${amount(max)}\u00a0€${unit ? ` ${unit}` : ''}`;
