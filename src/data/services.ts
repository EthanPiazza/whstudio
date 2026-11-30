// Sous-pages de prestation. `enabled: false` retire la page, les liens et l'option du formulaire.
/*
 * Fourchettes de prix indicatives, en euros. ⚠️ Estimations de départ à valider avant publication :
 * modifier `min`, `max` et `unit` dans PRICES ci-dessous.
 */
export type Price = { min: number; max: number; unit?: string; note?: string };

const PRICES: Record<string, Price> = {
	'sites-vitrines': { min: 590, max: 2500 },
	'sites-e-commerce': { min: 2500, max: 8000 },
	'sites-sur-mesure': { min: 5000, max: 20000 },
	'refonte-site-internet': { min: 1200, max: 6000 },
	'maintenance-hebergement': { min: 25, max: 150, unit: 'par mois' },
	'photographie-immobiliere': { min: 150, max: 400, unit: 'par bien' },
	'photographie-culinaire': { min: 300, max: 900, unit: 'par séance' },
	'photographie-produits': { min: 15, max: 50, unit: 'par produit' },
	'photographie-aerienne': { min: 250, max: 700, unit: 'par mission' },
	'video-immobiliere': { min: 350, max: 1200, unit: 'par bien' },
	'production-video': { min: 800, max: 5000, unit: 'par vidéo' },
	'referencement-seo': { min: 300, max: 1200, unit: 'par mois' },
	'google-ads-sea': { min: 250, max: 800, unit: 'par mois', note: 'Gestion des campagnes, budget publicitaire en plus.' },
	'publicite-reseaux-sociaux': { min: 250, max: 800, unit: 'par mois', note: 'Gestion des campagnes, budget publicitaire en plus.' },
	'communication-digitale': { min: 800, max: 3000 },
	'community-management': { min: 400, max: 1500, unit: 'par mois' },
	'identite-visuelle-branding': { min: 800, max: 4000 },
};

export type ServiceExtra = 'offers' | 'time-simulator' | 'mockups' | 'loyalty-demo' | 'stats';

export type Service = {
	expertise: string;
	slug: string;
	name: string;
	metaTitle: string;
	metaDescription: string;
	headline: string;
	lead: string;
	intro: string[];
	audience: string[];
	included: string[];
	steps: { title: string; text: string }[];
	needs: string[];
	faq: { question: string; answer: string }[];
	extras?: ServiceExtra[];
	related?: string[];
	enabled: boolean;
	price?: Price;
};

const all: Service[] = [
	/* Création web */
	{
		expertise: 'creation-web',
		slug: 'sites-vitrines',
		name: 'Sites vitrines',
		metaTitle: 'Création de site vitrine à Namur et en Wallonie — WH Studio',
		metaDescription:
			'Site vitrine rapide, lisible sur mobile et pensé pour générer des contacts : conception, textes, design, développement et mise en ligne à Namur et en Wallonie.',
		headline: 'Création de sites vitrines à Namur et en Wallonie',
		lead: 'Un site de quelques pages qui présente votre activité, rassure vos visiteurs et leur donne une raison claire de vous contacter.',
		intro: [
			'Le site vitrine convient à la plupart des indépendants, commerces et PME. Il présente vos services, vos horaires, vos réalisations et vos coordonnées, et il apparaît sur Google quand on cherche ce que vous faites près de chez vous.',
			'Nous rédigeons ou retravaillons les textes avec vous, intégrons vos photos ou les réalisons, et livrons un site que vous pouvez faire évoluer.',
		],
		audience: ['Indépendants et professions libérales', 'Commerces et restaurants', 'Artisans et entreprises de services', 'PME sans site ou avec un site daté'],
		included: [
			'Arborescence et parcours de visite',
			'Design dessiné pour votre activité',
			'Rédaction ou relecture des textes',
			'Affichage soigné sur mobile',
			'Formulaire de contact',
			'Référencement de base : structure, balises, vitesse',
			'Mise en ligne et nom de domaine',
			'Prise en main du site',
		],
		steps: [
			{ title: 'Échange', text: 'Votre activité, vos clients, ce que le site doit leur faire faire.' },
			{ title: 'Maquettes', text: 'La page d’accueil et les pages clés, à valider avant le développement.' },
			{ title: 'Développement', text: 'Intégration des contenus, tests sur mobile et sur ordinateur.' },
			{ title: 'Mise en ligne', text: 'Publication, vérifications finales et prise en main.' },
		],
		needs: ['Vos textes existants ou vos notes', 'Votre logo et vos photos, si vous en avez', 'Les accès à votre nom de domaine actuel, le cas échéant'],
		faq: [
			{
				question: 'Combien coûte un site vitrine ?',
				answer: 'Nos formules démarrent à 590 € pour un site simple. Le prix final dépend du nombre de pages, de la rédaction et des fonctionnalités ; vous recevez un devis détaillé après un premier échange.',
			},
			{
				question: 'Pourrai-je modifier mon site moi-même ?',
				answer: 'Selon la solution retenue, vous pourrez modifier vous-même les contenus courants comme les textes, les horaires ou les photos. Nous en parlons au moment du devis et restons disponibles pour les changements plus importants.',
			},
		],
		extras: ['offers', 'time-simulator', 'mockups'],
		related: ['refonte-site-internet', 'referencement-seo', 'photographie-immobiliere'],
		enabled: true,
	},
	{
		expertise: 'creation-web',
		slug: 'sites-e-commerce',
		name: 'Sites e-commerce',
		metaTitle: 'Création de site e-commerce à Namur — WH Studio',
		metaDescription:
			'Boutique en ligne claire et rapide : catalogue, paiement Bancontact et cartes, livraison, gestion des commandes. Création de sites e-commerce à Namur et en Belgique.',
		headline: 'Création de sites e-commerce',
		lead: 'Une boutique en ligne claire, rapide et simple à gérer au quotidien : catalogue, paiement, livraison et suivi des commandes.',
		intro: [
			'Vendre en ligne demande plus qu’un catalogue : des fiches produits qui répondent aux questions, une commande sans friction, des moyens de paiement adaptés au public belge comme Bancontact, et une gestion des stocks qui ne vous prend pas vos soirées.',
			'Nous vous conseillons la solution adaptée à votre volume et à votre budget, puis nous la configurons et la personnalisons. Les packshots peuvent être réalisés par notre pôle photo.',
		],
		audience: ['Commerces qui veulent vendre au-delà de leur quartier', 'Artisans et créateurs', 'Producteurs locaux et épiceries fines', 'Entreprises B2B avec un catalogue'],
		included: [
			'Choix de la plateforme adaptée',
			'Design de la boutique et des fiches produits',
			'Paiement en ligne selon la solution : Bancontact, cartes…',
			'Livraison et retrait en magasin',
			'Intégration de vos conditions générales de vente',
			'Import du catalogue',
			'Prise en main de la gestion des commandes',
		],
		steps: [
			{ title: 'Analyse', text: 'Votre catalogue, vos marges, vos contraintes de stock et de livraison.' },
			{ title: 'Choix et maquettes', text: 'La plateforme, puis le design des pages qui font vendre.' },
			{ title: 'Configuration', text: 'Import des produits, paiement, livraison, commandes de test.' },
			{ title: 'Lancement', text: 'Ouverture de la boutique et suivi des premières commandes.' },
		],
		needs: ['La liste de vos produits : prix, variantes, stock', 'Vos conditions de livraison et de retour', 'Un compte chez le prestataire de paiement choisi'],
		faq: [
			{
				question: 'Quelle plateforme utilisez-vous ?',
				answer: 'Cela dépend du projet : Shopify, WooCommerce ou une solution sur mesure. Nous vous expliquons les coûts mensuels et les limites de chacune avant de choisir.',
			},
			{
				question: 'Pouvez-vous photographier mes produits ?',
				answer: 'Oui. Nous réalisons des packshots sur fond neutre et des photos d’ambiance, retouchés aux formats de la boutique.',
			},
		],
		related: ['photographie-produits', 'google-ads-sea', 'maintenance-hebergement'],
		enabled: true,
	},
	{
		expertise: 'creation-web',
		slug: 'sites-sur-mesure',
		name: 'Sites sur mesure',
		metaTitle: 'Site internet et outil web sur mesure en Belgique — WH Studio',
		metaDescription:
			'Espace client, réservation, configurateur, catalogue métier, connexion à vos outils : développement front-end et back-end sur mesure à Namur et en Belgique.',
		headline: 'Sites internet et outils web sur mesure',
		lead: 'Quand un modèle standard ne suffit plus : espace client, réservation, configurateur, catalogue métier ou connexion à vos outils existants.',
		intro: [
			'Certains projets ont des règles propres : un calcul de prix, un parcours de réservation particulier, des contenus à synchroniser avec un logiciel interne. Plutôt que d’empiler des extensions, nous développons la fonctionnalité dont vous avez besoin.',
			'Front-end et back-end sont pensés ensemble, documentés et hébergés sur une infrastructure que nous maîtrisons.',
		],
		audience: ['PME aux processus spécifiques', 'Agences immobilières : catalogue de biens, demandes de visite', 'Organisations qui doivent relier plusieurs outils', 'Projets qui dépassent les limites d’un CMS'],
		included: [
			'Atelier de cadrage fonctionnel',
			'Prototype cliquable',
			'Développement front-end et back-end',
			'Connexions API : CRM, agenda, logiciel métier',
			'Tests et recette',
			'Documentation technique',
			'Hébergement et maintenance',
		],
		steps: [
			{ title: 'Cadrage', text: 'Les besoins, les utilisateurs, les priorités et ce qui peut attendre.' },
			{ title: 'Prototype', text: 'Un parcours cliquable pour valider avant d’écrire le code.' },
			{ title: 'Développement', text: 'Par étapes, avec une démonstration à chaque étape.' },
			{ title: 'Production', text: 'Mise en ligne, surveillance et évolutions.' },
		],
		needs: ['Une description de votre processus actuel', 'La documentation ou les accès des outils à connecter', 'Une personne de référence pour valider les étapes'],
		faq: [
			{
				question: 'Comment estimez-vous le budget ?',
				answer: 'Après l’atelier de cadrage, nous découpons le projet en fonctionnalités chiffrées séparément. Vous pouvez lancer une première version et ajouter le reste ensuite.',
			},
			{
				question: 'À qui appartient le code ?',
				answer: 'Les conditions de propriété et de licence sont précisées dans le devis, avant le début du développement.',
			},
		],
		related: ['maintenance-hebergement', 'sites-e-commerce'],
		enabled: true,
	},
	{
		expertise: 'creation-web',
		slug: 'refonte-site-internet',
		name: 'Refonte de site',
		metaTitle: 'Refonte de site internet à Namur — WH Studio',
		metaDescription:
			'Site lent, daté ou qui ne génère plus de demandes ? Audit, nouvelle structure, nouveau design et redirections pour garder votre référencement.',
		headline: 'Refonte de site internet',
		lead: 'Votre site existe, mais il est lent, daté, difficile à modifier ou ne génère plus de demandes. Nous le reconstruisons sans perdre ce qui fonctionne.',
		intro: [
			'Une refonte commence par un état des lieux : pages consultées, recherches qui amènent du trafic, formulaires utilisés, contenus encore utiles. Ce qui fonctionne est conservé, le reste est repensé.',
			'Nous mettons en place les redirections pour que les anciennes adresses mènent aux nouvelles pages : votre référencement ne repart pas de zéro.',
		],
		audience: ['Sites de plusieurs années, mal adaptés au mobile', 'Sites lents ou difficiles à mettre à jour', 'Entreprises dont l’offre ou l’identité a changé'],
		included: [
			'Audit de l’existant : contenus, SEO, performances',
			'Nouvelle arborescence',
			'Nouveau design',
			'Reprise et réécriture des contenus utiles',
			'Plan de redirections 301',
			'Bascule sans interruption',
			'Contrôle du référencement après la mise en ligne',
		],
		steps: [
			{ title: 'Audit', text: 'Inventaire des pages, du trafic et des points de friction.' },
			{ title: 'Structure', text: 'Nouvelle arborescence et maquettes.' },
			{ title: 'Migration', text: 'Développement, reprise des contenus, redirections.' },
			{ title: 'Suivi', text: 'Bascule, contrôle de l’indexation et corrections.' },
		],
		needs: ['Les accès à votre site actuel et à son hébergement', 'Les accès à Google Search Console et à vos statistiques, si vous en avez', 'Vos remarques sur ce qui ne va pas aujourd’hui'],
		faq: [
			{
				question: 'Vais-je perdre mon référencement ?',
				answer: 'Une refonte mal préparée peut faire chuter le trafic. Nous listons les pages qui reçoivent des visites et redirigeons chacune vers son équivalent. Une baisse temporaire reste possible ; nous la surveillons après la mise en ligne.',
			},
			{ question: 'Puis-je garder mon nom de domaine ?', answer: 'Oui, et c’est recommandé.' },
		],
		extras: ['stats'],
		related: ['sites-vitrines', 'referencement-seo'],
		enabled: true,
	},
	{
		expertise: 'creation-web',
		slug: 'maintenance-hebergement',
		name: 'Maintenance et hébergement',
		metaTitle: 'Maintenance et hébergement de site internet — WH Studio',
		metaDescription:
			'Hébergement, HTTPS, mises à jour, sauvegardes, surveillance et petites modifications. Maintenance de sites internet à Namur et en Belgique, y compris sites existants.',
		headline: 'Maintenance et hébergement de sites internet',
		lead: 'Mises à jour, sauvegardes, surveillance, petites modifications : votre site reste rapide, sécurisé et à jour, sans que vous ayez à vous en occuper.',
		intro: [
			'Un site non entretenu devient vulnérable : extensions obsolètes, certificat expiré, formulaire qui n’envoie plus rien sans que personne ne s’en rende compte. La maintenance évite ces mauvaises surprises.',
			'Nous pouvons héberger votre site ou intervenir sur votre hébergement actuel, y compris pour un site que nous n’avons pas créé, après un premier diagnostic.',
		],
		audience: ['Sites réalisés par WH Studio', 'Sites existants sans suivi technique', 'Boutiques en ligne pour qui une panne coûte des ventes'],
		included: [
			'Hébergement et nom de domaine',
			'Certificat HTTPS',
			'Mises à jour du système et des extensions',
			'Sauvegardes régulières',
			'Surveillance de la disponibilité',
			'Contrôle des formulaires',
			'Optimisation des performances',
			'Petites modifications de contenu',
		],
		steps: [
			{ title: 'Diagnostic', text: 'État du site, versions, sécurité, vitesse.' },
			{ title: 'Mise en place', text: 'Sauvegardes, surveillance et accès sécurisés.' },
			{ title: 'Entretien', text: 'Mises à jour et interventions régulières.' },
			{ title: 'Point régulier', text: 'Ce qui a été fait, ce qui mérite d’être amélioré.' },
		],
		needs: ['Les accès à l’hébergement et à l’administration du site', 'Les personnes à prévenir en cas de problème'],
		faq: [
			{
				question: 'Intervenez-vous sur un site créé par quelqu’un d’autre ?',
				answer: 'Oui, après un diagnostic qui nous permet de connaître son état et de vous dire franchement ce qui est possible.',
			},
			{
				question: 'Que se passe-t-il si mon site tombe en panne ?',
				answer: 'Les conditions d’intervention et les délais de réponse sont fixés dans le contrat de maintenance.',
			},
		],
		related: ['sites-sur-mesure', 'refonte-site-internet'],
		enabled: true,
	},

	/* Photographie */
	{
		expertise: 'photographie',
		slug: 'photographie-immobiliere',
		name: 'Photographie immobilière',
		metaTitle: 'Photographe immobilier à Namur et en Belgique — WH Studio',
		metaDescription:
			'Photos immobilières lumineuses et fidèles : intérieurs, extérieurs, perspectives corrigées, option drone. Photographe immobilier à Namur, en Wallonie et en Belgique.',
		headline: 'Photographie immobilière à Namur et en Belgique',
		lead: 'Des photos lumineuses, droites et fidèles au bien, pour des annonces qui donnent envie de visiter.',
		intro: [
			'Les acheteurs et les locataires décident en quelques secondes s’ils ouvrent une annonce. Des verticales droites, une exposition maîtrisée et des pièces préparées font la différence, sans tromper sur la réalité du bien.',
			'Nous photographions maisons, appartements, biens d’exception et locaux commerciaux, pour les agences, les promoteurs et les particuliers. Des vues aériennes par drone peuvent compléter la séance.',
		],
		audience: ['Agences immobilières', 'Promoteurs et architectes', 'Propriétaires qui vendent ou louent eux-mêmes', 'Gîtes et locations de vacances'],
		included: [
			'Conseils de préparation du bien',
			'Intérieurs et extérieurs',
			'Correction des perspectives et de l’exposition',
			'Retouche fidèle au bien',
			'Exports pour les portails et pour l’impression',
			'Option drone et vidéo',
		],
		steps: [
			{ title: 'Préparation', text: 'Rendez-vous et liste de préparation du bien.' },
			{ title: 'Séance', text: 'Prise de vue des pièces, des façades et des abords.' },
			{ title: 'Retouche', text: 'Sélection, lumière, couleurs, perspectives.' },
			{ title: 'Livraison', text: 'Galerie en ligne, fichiers prêts pour l’annonce.' },
		],
		needs: ['L’adresse et une description du bien', 'Un bien rangé et éclairé le jour de la séance', 'L’accord du propriétaire pour la prise de vue'],
		faq: [
			{
				question: 'Retouchez-vous les défauts du bien ?',
				answer: 'Nous corrigeons la lumière, les couleurs et les perspectives. Nous ne supprimons pas un défaut permanent, comme une fissure ou un poteau devant la façade : l’annonce doit rester fidèle.',
			},
			{
				question: 'Le drone est-il toujours possible ?',
				answer: 'Non. Certaines zones sont soumises à des restrictions de vol. Nous vérifions la faisabilité à partir de l’adresse avant la séance.',
			},
		],
		related: ['video-immobiliere', 'photographie-aerienne', 'sites-sur-mesure'],
		enabled: true,
	},
	{
		expertise: 'photographie',
		slug: 'photographie-culinaire',
		name: 'Photographie culinaire',
		metaTitle: 'Photographe culinaire à Namur et en Belgique — WH Studio',
		metaDescription:
			'Photos de plats, de salle et d’équipe pour restaurants, traiteurs et marques alimentaires : mise en scène, retouche et formats pour carte, site et réseaux.',
		headline: 'Photographie culinaire et photos de restaurant',
		lead: 'Des plats photographiés au bon moment, avec une lumière qui respecte les textures et les couleurs, pour votre carte, votre site et vos réseaux.',
		intro: [
			'La photo culinaire se joue en quelques minutes : un plat qui refroidit, une sauce qui fige, une herbe qui fane. Nous préparons la séance avec votre équipe pour que les assiettes arrivent au bon rythme, dressées comme pour un client.',
			'Nous photographions aussi la salle, la terrasse, l’équipe en cuisine et les détails qui font l’identité de votre établissement.',
		],
		audience: ['Restaurants, brasseries et bars', 'Traiteurs et boulangeries', 'Producteurs et marques alimentaires', 'Chefs à domicile'],
		included: [
			'Liste des plats et des ambiances',
			'Mise en scène et stylisme léger',
			'Plats, salle et équipe',
			'Retouche colorimétrique',
			'Formats pour carte, site, réseaux et plateformes de livraison',
		],
		steps: [
			{ title: 'Sélection', text: 'Les plats à photographier et le moment de la séance.' },
			{ title: 'Organisation', text: 'L’ordre de passage avec la cuisine.' },
			{ title: 'Séance', text: 'En dehors du service, dans votre lumière ou la nôtre.' },
			{ title: 'Livraison', text: 'Sélection, retouche et exports.' },
		],
		needs: ['Les plats prêts selon un ordre convenu', 'Une plage horaire hors service', 'Vos accessoires et votre vaisselle'],
		faq: [
			{
				question: 'Combien de plats en une séance ?',
				answer: 'Cela dépend de la complexité des dressages et des ambiances souhaitées. Nous établissons la liste ensemble pour fixer une durée réaliste.',
			},
			{ question: 'Pouvez-vous aussi filmer ?', answer: 'Oui. Des séquences courtes pour les réseaux sociaux peuvent être tournées pendant la même séance.' },
		],
		related: ['production-video', 'community-management', 'sites-vitrines'],
		enabled: true,
	},
	{
		expertise: 'photographie',
		slug: 'photographie-produits',
		name: 'Photographie de produits',
		metaTitle: 'Photographe de produits et packshots en Belgique — WH Studio',
		metaDescription:
			'Packshots sur fond neutre, détourage, photos de mise en situation et exports pour boutiques en ligne et marketplaces. Photographie de produits en Belgique.',
		headline: 'Photographie de produits et packshots',
		lead: 'Packshots sur fond neutre et photos de mise en situation, cohérents d’un produit à l’autre, prêts pour votre boutique en ligne et vos catalogues.',
		intro: [
			'Sur une boutique en ligne, la photo remplace le produit en main. Elle doit montrer la matière, la taille et les détails, sous plusieurs angles, avec le même éclairage sur toute la gamme.',
			'Nous réalisons des packshots détourés pour les fiches produits et les marketplaces, et des photos d’ambiance pour votre site, vos campagnes et vos réseaux sociaux.',
		],
		audience: ['Boutiques en ligne et marketplaces', 'Artisans et créateurs', 'Marques et fabricants', 'Commerces qui lancent leur e-shop'],
		included: [
			'Packshots sur fond blanc ou coloré',
			'Plusieurs angles et vues de détail',
			'Photos de mise en situation',
			'Détourage et retouche',
			'Harmonisation de la gamme',
			'Exports aux formats des plateformes',
		],
		steps: [
			{ title: 'Liste', text: 'Les références et les vues nécessaires pour chacune.' },
			{ title: 'Réception', text: 'Produits déposés ou séance sur place.' },
			{ title: 'Prise de vue', text: 'Éclairage constant, puis détourage et retouche.' },
			{ title: 'Livraison', text: 'Fichiers nommés par référence.' },
		],
		needs: ['Des produits propres et en état de présentation', 'La liste des références et des angles', 'Vos contraintes de format : boutique, marketplace'],
		faq: [
			{
				question: 'Faut-il vous envoyer les produits ?',
				answer: 'Selon le volume et la nature des produits, la séance se fait sur place ou à partir de produits déposés. Nous en convenons dans le devis.',
			},
			{
				question: 'Les fichiers sont-ils nommés par référence ?',
				answer: 'Oui, si vous nous fournissez la liste : les images s’importent alors plus facilement dans votre boutique.',
			},
		],
		related: ['sites-e-commerce', 'publicite-reseaux-sociaux'],
		enabled: true,
	},

	/* Drone et audiovisuel */
	{
		expertise: 'drone-audiovisuel',
		slug: 'photographie-aerienne',
		name: 'Photographie aérienne',
		metaTitle: 'Photographie aérienne par drone en Wallonie — WH Studio',
		metaDescription:
			'Photos aériennes par drone pour l’immobilier, les chantiers, le tourisme et les entreprises, dans le respect de la réglementation. Namur, Wallonie et Belgique.',
		headline: 'Photographie aérienne par drone',
		lead: 'Des vues d’ensemble qu’aucune photo prise au sol ne peut donner : implantation d’un bien, étendue d’un terrain, avancement d’un chantier, cadre d’un événement.',
		intro: [
			'Le drone montre le contexte : le jardin et son orientation, la proximité d’un bois ou d’un village, l’emprise d’un bâtiment. C’est souvent l’image qui fait comprendre un lieu en un coup d’œil.',
			'Les vols sont soumis à la réglementation européenne et belge. Pour chaque mission, nous vérifions la zone de vol, les autorisations nécessaires et la météo, et nous reportons la séance si la sécurité ou la qualité ne sont pas assurées.',
		],
		audience: ['Immobilier et promotion', 'Construction et suivi de chantier', 'Communes, tourisme et événements', 'Entreprises industrielles et agricoles'],
		included: ['Étude de faisabilité de la zone', 'Démarches d’autorisation si nécessaire', 'Photos aériennes en haute définition', 'Vues verticales et obliques', 'Retouche et exports'],
		steps: [
			{ title: 'Vérification', text: 'Zone, restrictions et autorisations.' },
			{ title: 'Planification', text: 'Date fixée selon la météo et la lumière.' },
			{ title: 'Vol', text: 'Prise de vue dans le respect des règles de sécurité.' },
			{ title: 'Livraison', text: 'Sélection, retouche et exports.' },
		],
		needs: ['L’adresse précise ou les coordonnées du site', 'L’accord du propriétaire des lieux', 'Les éventuelles contraintes d’accès'],
		faq: [
			{
				question: 'Peut-on voler partout ?',
				answer: 'Non. Les abords des aéroports et certaines zones urbaines, militaires ou naturelles sont restreints ou interdits. Nous vous répondons après vérification de l’adresse.',
			},
			{ question: 'Et s’il pleut ou s’il y a du vent ?', answer: 'Le vol est reporté à une date convenue ensemble.' },
		],
		related: ['video-immobiliere', 'photographie-immobiliere'],
		enabled: true,
	},
	{
		expertise: 'drone-audiovisuel',
		slug: 'video-immobiliere',
		name: 'Vidéo immobilière',
		metaTitle: 'Vidéo immobilière et drone en Belgique — WH Studio',
		metaDescription:
			'Visites vidéo de biens immobiliers, plans aériens par drone, montage et versions pour annonces et réseaux sociaux. Vidéo immobilière à Namur et en Belgique.',
		headline: 'Vidéo immobilière et présentation de biens',
		lead: 'Une visite filmée qui fait comprendre l’agencement d’un bien avant même la première visite, pour l’annonce, le site de l’agence et les réseaux sociaux.',
		intro: [
			'La vidéo répond à une question que les photos laissent en suspens : comment les pièces s’enchaînent-elles ? Une visite fluide, filmée au stabilisateur et complétée par des plans aériens, donne une idée juste des volumes et de l’environnement.',
			'Nous livrons une version complète pour le site et une version courte au format vertical pour Instagram, Facebook ou TikTok.',
		],
		audience: ['Agences immobilières', 'Promoteurs', 'Biens d’exception ou atypiques', 'Locations de vacances'],
		included: [
			'Repérage du parcours de visite',
			'Tournage intérieur stabilisé',
			'Plans aériens si la zone le permet',
			'Montage, musique sous licence et titrage',
			'Version horizontale et version verticale',
		],
		steps: [
			{ title: 'Repérage', text: 'Le parcours de visite et les plans à tourner.' },
			{ title: 'Tournage', text: 'Souvent le même jour que la séance photo.' },
			{ title: 'Montage', text: 'Une première version à valider, puis les retouches.' },
			{ title: 'Livraison', text: 'Les versions pour chaque support.' },
		],
		needs: ['Un bien préparé comme pour une visite', 'Les informations à afficher : surface, chambres, PEB…', 'Votre logo pour l’habillage'],
		faq: [
			{
				question: 'Peut-on combiner photos et vidéo le même jour ?',
				answer: 'Oui, c’est le plus simple : une seule préparation du bien, un seul rendez-vous.',
			},
			{ question: 'La musique est-elle libre de droits ?', answer: 'Nous utilisons des musiques sous licence compatible avec une diffusion commerciale.' },
		],
		related: ['photographie-immobiliere', 'photographie-aerienne'],
		enabled: true,
	},
	{
		expertise: 'drone-audiovisuel',
		slug: 'production-video',
		name: 'Production vidéo',
		metaTitle: 'Production vidéo et vidéos promotionnelles à Namur — WH Studio',
		metaDescription:
			'Vidéos de présentation, films promotionnels, captations et formats courts pour les réseaux sociaux : écriture, tournage, montage. Production vidéo à Namur.',
		headline: 'Production vidéo et contenus pour les réseaux sociaux',
		lead: 'Vidéos de présentation, films promotionnels, captations d’événements et formats courts pour les réseaux, de l’écriture au montage final.',
		intro: [
			'Une bonne vidéo d’entreprise est d’abord un bon message. Nous commençons par écrire ce que la vidéo doit faire comprendre, puis nous choisissons la forme : interview, démonstration, film d’ambiance ou série de formats courts.',
			'Le tournage est léger et s’adapte à votre activité, pour filmer votre équipe sans désorganiser une journée de travail.',
		],
		audience: ['PME et commerces', 'Restaurants et métiers de bouche', 'Événements et associations', 'Marques qui publient souvent sur les réseaux'],
		included: [
			'Écriture du message et du scénario',
			'Préparation du tournage',
			'Tournage image et son',
			'Montage, étalonnage et sous-titres',
			'Déclinaisons par réseau social',
			'Musique sous licence',
		],
		steps: [
			{ title: 'Brief', text: 'L’objectif, le public, le message.' },
			{ title: 'Préparation', text: 'Scénario, lieux, personnes, planning.' },
			{ title: 'Tournage', text: 'Sur une ou plusieurs demi-journées selon le projet.' },
			{ title: 'Montage', text: 'Versions, allers-retours, livraison.' },
		],
		needs: ['Les objectifs de la vidéo et son public', 'Les personnes et les lieux à filmer', 'Le consentement des personnes filmées'],
		faq: [
			{ question: 'Faut-il sous-titrer ?', answer: 'Pour les réseaux sociaux, c’est recommandé : beaucoup de vidéos y sont regardées sans le son.' },
			{ question: 'Combien de temps faut-il ?', answer: 'Cela dépend du format. Le planning est fixé dans le devis, avec ses étapes de validation.' },
		],
		related: ['publicite-reseaux-sociaux', 'community-management', 'photographie-culinaire'],
		enabled: true,
	},

	/* Marketing et communication */
	{
		expertise: 'marketing-communication',
		slug: 'referencement-seo',
		name: 'Référencement naturel (SEO)',
		metaTitle: 'Agence SEO à Namur — référencement naturel — WH Studio',
		metaDescription:
			'Audit, optimisation technique, contenus et référencement local Google Business Profile. Référencement naturel pour les entreprises de Namur et de Wallonie.',
		headline: 'Référencement naturel (SEO) à Namur',
		lead: 'Apparaître sur Google quand vos futurs clients cherchent ce que vous proposez, près de chez eux, sans payer chaque clic.',
		intro: [
			'Le référencement naturel repose sur trois choses : un site techniquement sain, des contenus qui répondent précisément aux recherches, et une présence locale cohérente, de la fiche Google Business Profile aux annuaires.',
			'C’est un travail de fond. Les premiers effets se mesurent généralement en mois, pas en jours. Nous vous montrons régulièrement l’évolution des positions, du trafic et des demandes.',
		],
		audience: ['Entreprises locales de Namur et de Wallonie', 'Sites dont le trafic stagne', 'Boutiques en ligne', 'Métiers qui dépendent des recherches « près de chez moi »'],
		included: [
			'Audit technique et sémantique',
			'Recherche des requêtes utiles',
			'Optimisation des pages et des balises',
			'Rédaction ou réécriture de contenus',
			'Optimisation de la fiche Google Business Profile',
			'Suivi des positions et rapports',
		],
		steps: [
			{ title: 'Audit', text: 'État du site et choix des requêtes prioritaires.' },
			{ title: 'Technique', text: 'Corrections de structure, de vitesse et d’indexation.' },
			{ title: 'Contenus', text: 'Pages, textes et référencement local.' },
			{ title: 'Suivi', text: 'Mesures, rapports et ajustements.' },
		],
		needs: ['Les accès à Google Search Console et à vos statistiques', 'Les accès à votre fiche Google Business Profile', 'Votre connaissance du métier et de vos clients'],
		faq: [
			{
				question: 'Pouvez-vous garantir la première place ?',
				answer: 'Non, et personne ne le peut honnêtement : Google décide seul de son classement. Nous nous engageons sur le travail réalisé et sur la transparence des résultats.',
			},
			{
				question: 'Faut-il un nouveau site pour faire du SEO ?',
				answer: 'Pas forcément. Nous commençons par auditer votre site actuel et ne recommandons une refonte que si elle est vraiment nécessaire.',
			},
		],
		related: ['google-ads-sea', 'refonte-site-internet', 'communication-digitale'],
		enabled: true,
	},
	{
		expertise: 'marketing-communication',
		slug: 'google-ads-sea',
		name: 'Google Ads et SEA',
		metaTitle: 'Google Ads en Belgique — gestion de campagnes SEA — WH Studio',
		metaDescription:
			'Campagnes Google Ads structurées, mots-clés, annonces, suivi des conversions et optimisation. Gestion de campagnes SEA pour les entreprises en Belgique.',
		headline: 'Campagnes Google Ads (SEA)',
		lead: 'Des annonces payantes en haut des résultats de Google, ciblées sur les recherches qui rapportent et suivies dans la durée.',
		intro: [
			'Google Ads apporte des visites dès le lancement d’une campagne. C’est utile pour une nouvelle activité, une offre saisonnière ou un service très concurrentiel. Mal réglé, c’est aussi un moyen rapide de dépenser un budget sans résultat.',
			'Nous structurons les campagnes, choisissons les mots-clés et les exclusions, rédigeons les annonces et mesurons les conversions réelles : appels, formulaires, ventes.',
		],
		audience: ['Lancement d’une activité ou d’un service', 'Offres saisonnières et promotions', 'Boutiques en ligne', 'Secteurs où le SEO prend du temps'],
		included: [
			'Objectifs et budget',
			'Mots-clés et exclusions',
			'Création des campagnes et des annonces',
			'Pages d’atterrissage si nécessaire',
			'Suivi des conversions',
			'Optimisation et rapports réguliers',
		],
		steps: [
			{ title: 'Objectifs', text: 'Budget, zone de diffusion, ce qui compte comme un résultat.' },
			{ title: 'Mesure', text: 'Suivi des conversions avant le lancement.' },
			{ title: 'Lancement', text: 'Campagnes, annonces, enchères.' },
			{ title: 'Optimisation', text: 'Ajustements réguliers à partir des données.' },
		],
		needs: ['Un compte Google Ads, ou sa création avec vous', 'Le budget publicitaire, payé directement à Google', 'Vos objectifs commerciaux et vos marges'],
		faq: [
			{
				question: 'Le budget publicitaire est-il compris dans vos honoraires ?',
				answer: 'Non. Le budget est payé directement à Google, sur votre compte. Nos honoraires couvrent la création et la gestion des campagnes.',
			},
			{
				question: 'Quel budget prévoir ?',
				answer: 'Il dépend de la concurrence sur vos mots-clés et de votre zone. Nous l’estimons avec vous avant le lancement.',
			},
		],
		related: ['referencement-seo', 'publicite-reseaux-sociaux', 'sites-e-commerce'],
		enabled: true,
	},
	{
		expertise: 'marketing-communication',
		slug: 'publicite-reseaux-sociaux',
		name: 'Publicité sur les réseaux sociaux',
		metaTitle: 'Publicité Facebook, Instagram et LinkedIn (SMA) — WH Studio',
		metaDescription:
			'Campagnes publicitaires sur Facebook, Instagram et LinkedIn : ciblage, visuels et vidéos produits pour chaque format, tests et suivi. Namur et Belgique.',
		headline: 'Publicité sur les réseaux sociaux (SMA)',
		lead: 'Des campagnes sur Facebook, Instagram et LinkedIn pour toucher un public précis, avec des visuels et des vidéos produits pour chaque format.',
		intro: [
			'Sur les réseaux, la publicité interrompt quelqu’un qui ne cherchait rien. Le visuel et la première phrase doivent retenir l’attention immédiatement, et le ciblage doit éviter de payer pour des personnes qui ne deviendront jamais clientes.',
			'Comme nous produisons aussi les photos et les vidéos, les créations sont pensées pour chaque format, testées et renouvelées.',
		],
		audience: ['Commerces et restaurants au public local', 'Événements et ouvertures', 'Recrutement', 'Marques et boutiques en ligne'],
		included: ['Stratégie et ciblage', 'Visuels et vidéos', 'Rédaction des annonces', 'Paramétrage des campagnes', 'Tests de variantes', 'Suivi et rapports'],
		steps: [
			{ title: 'Objectif', text: 'Ce que la campagne doit obtenir, et auprès de qui.' },
			{ title: 'Création', text: 'Visuels, vidéos et textes pour chaque format.' },
			{ title: 'Diffusion', text: 'Lancement et tests de variantes.' },
			{ title: 'Analyse', text: 'Résultats, coûts et ajustements.' },
		],
		needs: ['L’accès à votre compte publicitaire Meta ou à votre page LinkedIn', 'Le budget publicitaire, payé à la plateforme', 'Vos contraintes : zones, périodes, offres'],
		faq: [
			{
				question: 'Quelle plateforme choisir ?',
				answer: 'Instagram et Facebook conviennent souvent au grand public et aux commerces locaux, LinkedIn aux services aux entreprises et au recrutement. Nous vous conseillons selon votre cible.',
			},
			{
				question: 'Le budget publicitaire est-il compris ?',
				answer: 'Non. Il est payé directement à la plateforme ; nos honoraires couvrent la création et la gestion.',
			},
		],
		related: ['production-video', 'community-management', 'google-ads-sea'],
		enabled: true,
	},
	{
		expertise: 'marketing-communication',
		slug: 'communication-digitale',
		name: 'Communication digitale',
		metaTitle: 'Agence de communication digitale à Namur — WH Studio',
		metaDescription:
			'Stratégie digitale, messages, canaux, calendrier éditorial et outils de fidélisation. Agence de communication digitale à Namur et en Wallonie.',
		headline: 'Stratégie et communication digitale',
		lead: 'Un plan clair pour savoir quoi dire, à qui, sur quels canaux et à quel rythme, plutôt qu’une succession d’actions isolées.',
		intro: [
			'Beaucoup d’entreprises publient sans plan : un post quand on y pense, une campagne quand les ventes baissent. Une stratégie digitale définit les messages, les canaux et le calendrier, en fonction de vos objectifs et de vos moyens.',
			'Nous pouvons ensuite produire les contenus, ou vous accompagner pour les réaliser en interne.',
		],
		audience: ['Entreprises qui communiquent sans plan défini', 'Commerces qui veulent fidéliser leur clientèle', 'Lancements de produit ou d’activité'],
		included: [
			'Analyse de votre communication actuelle',
			'Cibles et messages',
			'Choix des canaux',
			'Calendrier éditorial',
			'Création de contenus',
			'Outils de fidélisation : QR codes, offres, newsletter',
		],
		steps: [
			{ title: 'État des lieux', text: 'Ce que vous faites aujourd’hui et ce que cela donne.' },
			{ title: 'Stratégie', text: 'Cibles, messages, canaux.' },
			{ title: 'Plan d’action', text: 'Calendrier, rôles, contenus à produire.' },
			{ title: 'Bilan', text: 'Ce qui a fonctionné, ce qu’on ajuste.' },
		],
		needs: ['Vos objectifs commerciaux', 'Vos supports existants', 'Une personne de contact pour valider'],
		faq: [
			{ question: 'Faut-il être présent sur tous les réseaux ?', answer: 'Non. Mieux vaut un ou deux canaux bien tenus que cinq comptes abandonnés.' },
			{
				question: 'Pouvez-vous former notre équipe ?',
				answer: 'Oui, si vous préférez gérer la communication en interne, nous pouvons vous accompagner sur les outils et la méthode.',
			},
		],
		extras: ['loyalty-demo'],
		related: ['community-management', 'referencement-seo', 'identite-visuelle-branding'],
		enabled: true,
	},
	{
		expertise: 'marketing-communication',
		slug: 'community-management',
		name: 'Community management',
		metaTitle: 'Community manager à Namur — gestion des réseaux sociaux — WH Studio',
		metaDescription:
			'Calendrier éditorial, création de publications, photos et vidéos sur place, programmation, modération et bilans. Gestion de réseaux sociaux à Namur.',
		headline: 'Community management',
		lead: 'La gestion de vos réseaux sociaux au quotidien : planification, création des publications, réponses aux messages et suivi des statistiques.',
		intro: [
			'Tenir des réseaux sociaux demande de la régularité, ce qui est difficile quand on gère une entreprise. Nous préparons un calendrier, créons les publications à partir de vos actualités et de vos photos, et les programmons.',
			'Vous gardez la validation : rien n’est publié sans votre accord, sauf si vous en décidez autrement.',
		],
		audience: ['Commerces, restaurants et indépendants', 'PME sans personne dédiée à la communication', 'Associations et événements'],
		included: [
			'Calendrier éditorial',
			'Visuels et textes des publications',
			'Photos et vidéos réalisées sur place',
			'Programmation',
			'Modération selon vos consignes',
			'Bilan des statistiques',
		],
		steps: [
			{ title: 'Audit', text: 'Vos comptes, votre public, votre ligne éditoriale.' },
			{ title: 'Calendrier', text: 'Les publications prévues, soumises à validation.' },
			{ title: 'Animation', text: 'Publication, réponses, modération.' },
			{ title: 'Bilan', text: 'Ce qui fonctionne, ce qu’on change.' },
		],
		needs: ['Les accès administrateur à vos comptes', 'Vos actualités, offres et événements', 'Une personne pour valider les publications'],
		faq: [
			{
				question: 'À quelle fréquence publier ?',
				answer: 'Cela dépend du réseau et de vos moyens. Nous préférons un rythme tenable sur la durée à un démarrage intense suivi d’un silence.',
			},
			{
				question: 'Répondez-vous aux messages privés ?',
				answer: 'Si vous le souhaitez, selon des consignes définies ensemble ; les demandes commerciales vous sont transmises.',
			},
		],
		related: ['publicite-reseaux-sociaux', 'production-video', 'photographie-culinaire'],
		enabled: true,
	},
	{
		expertise: 'marketing-communication',
		slug: 'identite-visuelle-branding',
		name: 'Identité visuelle et branding',
		metaTitle: 'Création de logo et identité visuelle à Namur — WH Studio',
		metaDescription:
			'Logo, couleurs, typographies, charte graphique et déclinaisons sur vos supports. Identité visuelle et branding pour entreprises et commerces à Namur.',
		headline: 'Identité visuelle, logo et branding',
		lead: 'Un logo, des couleurs, des typographies et des règles d’usage qui rendent votre entreprise reconnaissable sur tous vos supports.',
		intro: [
			'Une identité visuelle ne se limite pas au logo. C’est un ensemble cohérent que l’on retrouve sur votre site, vos réseaux, vos véhicules, vos cartes de visite ou votre devanture.',
			'Nous partons de votre positionnement et de votre clientèle, proposons des pistes argumentées, puis déclinons la piste retenue dans une charte graphique simple à appliquer.',
		],
		audience: ['Créations d’entreprise', 'Entreprises dont l’image ne correspond plus à l’activité', 'Commerces et restaurants avant ouverture', 'Projets immobiliers : nom et identité d’une résidence'],
		included: [
			'Atelier de positionnement',
			'Pistes créatives',
			'Logo et déclinaisons',
			'Couleurs et typographies',
			'Charte graphique',
			'Premiers supports',
			'Fichiers sources',
		],
		steps: [
			{ title: 'Atelier', text: 'Votre histoire, vos clients, vos concurrents.' },
			{ title: 'Pistes', text: 'Plusieurs directions, chacune argumentée.' },
			{ title: 'Affinage', text: 'La piste retenue, travaillée en détail.' },
			{ title: 'Charte', text: 'Règles d’usage et fichiers finaux.' },
		],
		needs: ['Votre histoire, vos valeurs, vos concurrents', 'Les supports sur lesquels l’identité sera utilisée', 'Une personne décisionnaire pour les validations'],
		faq: [
			{ question: 'Combien de pistes proposez-vous ?', answer: 'Le nombre de pistes et d’allers-retours est fixé dans le devis.' },
			{ question: 'Recevrai-je les fichiers sources ?', answer: 'Oui, en vectoriel et aux formats web, avec la charte d’utilisation.' },
		],
		related: ['sites-vitrines', 'communication-digitale'],
		enabled: true,
	},
];

export const services = all.filter(({ enabled }) => enabled).map((service) => ({ ...service, price: PRICES[service.slug] }));

export const servicesOf = (expertise: string) => services.filter((service) => service.expertise === expertise);

export const getService = (slug: string) => services.find((service) => service.slug === slug);

export const serviceHref = (service: Pick<Service, 'expertise' | 'slug'>) => `/${service.expertise}/${service.slug}/`;
