// Ajouter ici l'identifiant de chaque nouvelle section : les liens qui y mènent s'activent alors.
const availableSections = new Set(['accueil', 'services', 'offres', 'a-propos', 'reservation', 'contact']);

export const navLinks = [
	{ label: 'Accueil', id: 'accueil' },
	{ label: 'Services', id: 'services' },
	{ label: 'Offres', id: 'offres' },
	{ label: 'À propos', id: 'a-propos' },
	{ label: 'Contact', id: 'contact' },
];

// `base` vaut '/' depuis une page autre que l'accueil, pour que l'ancre y ramène.
export const sectionHref = (id: string, base = '') => (availableSections.has(id) ? `${base}#${id}` : undefined);
