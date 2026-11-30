/*
 * Réalisations. `kind: 'demo'` = démonstration interne, toujours signalée comme telle.
 * Un vrai projet client (`kind: 'client'`) avec `body` génère sa page /realisations/<slug>/.
 * Ne jamais ajouter un client sans son accord ni présenter une démonstration comme un client.
 */
export const categories = [
	{ slug: 'webdesign', label: 'Webdesign' },
	{ slug: 'immobilier', label: 'Immobilier' },
	{ slug: 'culinaire', label: 'Culinaire' },
	{ slug: 'produits', label: 'Produits' },
	{ slug: 'drone', label: 'Drone' },
	{ slug: 'video', label: 'Vidéo' },
	{ slug: 'identite-visuelle', label: 'Identité visuelle' },
] as const;

export type CategorySlug = (typeof categories)[number]['slug'];

export type Project = {
	slug: string;
	kind: 'demo' | 'client';
	title: string;
	client?: string;
	categories: CategorySlug[];
	summary: string;
	/** Maquette de site fictive (composant dans components/site-previews). */
	preview?: 'restaurant' | 'salon' | 'artisan' | 'boutique' | 'sport' | 'services';
	/** Identifiant d'image dans src/assets/media. */
	media?: string;
	alt: string;
	year?: number;
	body?: string[];
};

export const projects: Project[] = [
	{
		slug: 'demo-restaurant',
		kind: 'demo',
		title: 'Restaurant gastronomique',
		categories: ['webdesign'],
		summary: 'Carte digitale, réservation et click & collect, sur un fond sombre qui laisse la place aux assiettes.',
		preview: 'restaurant',
		alt: 'Maquette fictive d’un site de restaurant gastronomique : fond sombre, illustration d’une assiette et bouton de réservation.',
	},
	{
		slug: 'demo-salon',
		kind: 'demo',
		title: 'Salon de coiffure',
		categories: ['webdesign'],
		summary: 'Prestations et durées lisibles d’un coup d’œil, prise de rendez-vous en un geste.',
		preview: 'salon',
		alt: 'Maquette fictive d’un site de salon de coiffure : design beige minimaliste, liste de prestations et bouton de rendez-vous.',
	},
	{
		slug: 'demo-artisan',
		kind: 'demo',
		title: 'Menuisier artisan',
		categories: ['webdesign'],
		summary: 'Réalisations mises en avant, demande de devis simplifiée et zone d’intervention claire.',
		preview: 'artisan',
		alt: 'Maquette fictive d’un site d’artisan : ambiance chaleureuse, portfolio de réalisations et bouton de demande de devis.',
	},
	{
		slug: 'demo-boutique',
		kind: 'demo',
		title: 'Boutique de créateurs',
		categories: ['webdesign'],
		summary: 'Grille produits épurée, prix visibles, parcours d’achat court.',
		preview: 'boutique',
		alt: 'Maquette fictive d’un site de boutique : design épuré et grille de quatre produits avec leurs prix.',
	},
	{
		slug: 'demo-coach',
		kind: 'demo',
		title: 'Coach sportif',
		categories: ['webdesign'],
		summary: 'Planning des séances, programmes et réservation, dans une mise en page contrastée.',
		preview: 'sport',
		alt: 'Maquette fictive d’un site de coach sportif : design contrasté, planning de séances et bouton de réservation.',
	},
	{
		slug: 'demo-services',
		kind: 'demo',
		title: 'Cabinet de services',
		categories: ['webdesign'],
		summary: 'Présentation sobre, trois prestations et un contact direct.',
		preview: 'services',
		alt: 'Maquette fictive d’un site vitrine professionnel : design sobre, trois prestations et bouton de contact.',
	},
];

export const clientProjects = projects.filter((project) => project.kind === 'client');
export const projectHref = (project: Project) => (project.kind === 'client' && project.body ? `/realisations/${project.slug}/` : undefined);
