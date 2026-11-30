// Les quatre pôles. `enabled: false` masque une prestation partout sur le site (après `npm run build`).
export type Prestation = { label: string; enabled: boolean };

export type Expertise = {
	slug: string;
	index: string;
	name: string;
	navLabel: string;
	metaTitle: string;
	metaDescription: string;
	headline: string;
	lead: string;
	summary: string;
	approach: string[];
	prestations: Prestation[];
};

const on = (...labels: string[]): Prestation[] => labels.map((label) => ({ label, enabled: true }));

export const expertises: Expertise[] = [
	{
		slug: 'creation-web',
		index: '01',
		name: 'Création web',
		navLabel: 'Création web',
		metaTitle: 'Création de site internet à Namur et en Wallonie — WH Studio',
		metaDescription:
			'Sites vitrines, e-commerce et sur mesure, refonte, hébergement et maintenance. Une agence web à Namur qui conçoit, développe et suit votre site.',
		headline: 'Création de sites internet, de la première maquette à la mise en ligne.',
		lead: 'Nous concevons, développons et maintenons des sites vitrines, des boutiques en ligne et des outils sur mesure pour les indépendants, les commerces et les entreprises de Namur et du reste de la Wallonie.',
		summary: 'Sites vitrines, boutiques en ligne, outils sur mesure, refonte, hébergement et maintenance.',
		approach: [
			'Un site commence par une question simple : que doit faire le visiteur une fois arrivé ? Appeler, réserver, demander un devis, acheter. Nous construisons l’arborescence, les textes et le design autour de cette réponse.',
			'Le design et le développement sont faits chez nous, sans thème acheté puis retouché. Les pages restent légères, s’affichent vite sur mobile et le site reste simple à faire évoluer.',
			'Comme nous réalisons aussi les photos et les vidéos, le site n’attend pas des visuels qui n’arrivent jamais : l’image fait partie du projet dès le départ.',
		],
		prestations: on(
			'Création de sites internet de A à Z',
			'Sites vitrines',
			'Sites e-commerce',
			'Sites sur mesure',
			'Refonte de sites existants',
			'Webdesign',
			'UX/UI design',
			'Développement front-end et back-end',
			'Fonctionnalités personnalisées',
			'Responsive design',
			'Hébergement',
			'Maintenance',
			'Optimisation des performances',
			'Sécurisation',
			'Accompagnement et suivi',
		),
	},
	{
		slug: 'photographie',
		index: '02',
		name: 'Photographie professionnelle',
		navLabel: 'Photographie',
		metaTitle: 'Photographe immobilier, culinaire et produits à Namur — WH Studio',
		metaDescription:
			'Photographie immobilière, d’intérieur, culinaire, de produits et packshots e-commerce, retouche comprise. Photographe professionnel à Namur et en Belgique.',
		headline: 'Photographie professionnelle pour l’immobilier, la restauration et les produits.',
		lead: 'Des images nettes, bien éclairées et cadrées pour l’usage prévu : annonce immobilière, carte de restaurant, fiche produit, site internet ou réseaux sociaux. Prise de vue, retouche et livraison dans les formats dont vous avez besoin.',
		summary: 'Immobilier, architecture et intérieurs, culinaire et restaurants, produits et packshots, retouche.',
		approach: [
			'Avant la séance, nous établissons ensemble la liste des images nécessaires et leur destination. Une photo pour une annonce immobilière ne se cadre pas comme une photo pour la page d’accueil d’un restaurant.',
			'Sur place, nous travaillons la lumière, les lignes et la mise en scène. Après la séance, chaque image est sélectionnée, retouchée et exportée aux bons formats, prête à publier.',
		],
		prestations: on(
			'Photographie immobilière',
			'Photographie architecturale',
			'Photographie d’intérieur',
			'Photographie culinaire',
			'Photographie pour restaurants',
			'Photographie de produits',
			'Packshots e-commerce',
			'Photographie commerciale',
			'Retouche professionnelle',
			'Postproduction',
		),
	},
	{
		slug: 'drone-audiovisuel',
		index: '03',
		name: 'Drone et audiovisuel',
		navLabel: 'Drone et vidéo',
		metaTitle: 'Drone, vidéo immobilière et production vidéo en Belgique — WH Studio',
		metaDescription:
			'Photos et vidéos aériennes par drone, vidéos immobilières, films promotionnels, montage et contenus pour les réseaux sociaux, à Namur et en Belgique.',
		headline: 'Prises de vue aériennes et vidéo, du tournage au montage.',
		lead: 'Photos et vidéos par drone, visites filmées de biens immobiliers, films promotionnels et formats courts pour les réseaux sociaux. Nous préparons le tournage, filmons, montons et livrons des fichiers prêts à diffuser.',
		summary: 'Photo et vidéo par drone, vidéo immobilière, films promotionnels, montage et formats réseaux.',
		approach: [
			'Chaque vol est préparé : zone, hauteur, météo, autorisations éventuelles et sécurité des personnes. Certaines zones, comme les abords d’aérodromes ou certains centres urbains, sont restreintes ; nous vérifions la faisabilité avant de confirmer une date.',
			'Le montage suit le support de diffusion : format horizontal pour un site ou YouTube, vertical pour Instagram et TikTok, version courte pour une annonce.',
		],
		prestations: on(
			'Photographie aérienne par drone',
			'Vidéographie aérienne',
			'Photographie immobilière par drone',
			'Vidéos immobilières',
			'Présentation de propriétés',
			'Vidéos promotionnelles',
			'Production de contenus audiovisuels',
			'Montage vidéo',
			'Contenus pour les réseaux sociaux',
		),
	},
	{
		slug: 'marketing-communication',
		index: '04',
		name: 'Marketing et communication',
		navLabel: 'Marketing',
		metaTitle: 'Agence SEO, Google Ads et communication à Namur — WH Studio',
		metaDescription:
			'Référencement naturel, Google Ads, publicité sur les réseaux sociaux, community management, identité visuelle et logo. Agence de communication à Namur.',
		headline: 'Référencement, publicité et communication pour être trouvé et reconnu.',
		lead: 'SEO, Google Ads, publicité sur Meta et LinkedIn, gestion de vos réseaux sociaux et identité visuelle. Nous partons de vos objectifs commerciaux et mesurons ce qui fonctionne.',
		summary: 'SEO, Google Ads, publicité sociale, stratégie, community management, identité visuelle et logo.',
		approach: [
			'Un site sans visiteurs ne sert à rien, et des visiteurs sans message clair ne deviennent pas des clients. Nous commençons par votre positionnement : à qui vous vous adressez, ce qui vous distingue, ce que vous voulez vendre en priorité.',
			'Viennent ensuite les canaux : référencement naturel pour le long terme, campagnes payantes pour des résultats rapides et mesurables, réseaux sociaux pour entretenir le lien. Vous recevez des rapports lisibles, sans jargon.',
			'Nous ne promettons pas la première position sur Google : personne ne peut honnêtement la garantir.',
		],
		prestations: on(
			'SEO : référencement naturel',
			'SEA : Google Ads',
			'SMA : publicité sur les réseaux sociaux',
			'Stratégie digitale',
			'Community management',
			'Création de contenus',
			'Communication digitale',
			'Identité visuelle',
			'Création de logos',
			'Branding',
			'Direction artistique',
		),
	},
];

export const getExpertise = (slug: string) => {
	const expertise = expertises.find((item) => item.slug === slug);
	if (!expertise) throw new Error(`Expertise inconnue : ${slug}`);
	return expertise;
};

export const enabledPrestations = (expertise: Expertise) => expertise.prestations.filter(({ enabled }) => enabled).map(({ label }) => label);
