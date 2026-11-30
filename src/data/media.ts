/*
 * Emplacements photo. Pour remplacer une image : déposer `src/assets/media/<id>.jpg`
 * (ou .png, .webp, .avif), adapter `alt` et supprimer `credit`.
 * `credit` = image provisoire d'une banque libre (licence Unsplash), signalée comme illustration.
 */
export type MediaSlot = { alt: string; hint: string; credit?: { name: string; url: string } };

const unsplash = (name: string, id: string) => ({ name, url: `https://unsplash.com/photos/${id}` });

export const mediaSlots: Record<string, MediaSlot> = {
	'accueil-principale': { alt: 'Salon lumineux aux fauteuils en cuir fauve et cheminée', hint: 'Intérieur immobilier, lumière naturelle', credit: unsplash('Clay Banks', 'CCQi3pV95k0') },
	'accueil-secondaire': { alt: 'Assiettes de cuisine gastronomique dressées sur une table', hint: 'Plat dressé, vue rapprochée', credit: unsplash('Filipp Romanovski', 'Jo2amZV_Jcw') },
	'accueil-tertiaire': { alt: 'Vue aérienne d’une grande maison entourée de pelouses', hint: 'Vue aérienne par drone', credit: unsplash('Daniel Barnes', 'PyFzygP2eNg') },
	agence: { alt: 'Deux boîtiers photo et quatre objectifs posés sur un sol gris', hint: 'Coulisses d’une séance', credit: unsplash('insung yoon', 's8uXZ7Y_QB0') },
	'creation-web': { alt: 'Ordinateur portable ouvert sur un bureau en bois clair', hint: 'Site réalisé, écran et mobile', credit: unsplash('Kari Shea', '1SAnrIxw5OY') },
	photographie: { alt: 'Intérieur en bois aux courbes architecturales et grande baie vitrée', hint: 'Architecture intérieure', credit: unsplash('Declan Sun', 'v5CP2itkU-0') },
	'drone-audiovisuel': { alt: 'Vue aérienne d’un village entouré de champs', hint: 'Paysage vu du drone', credit: unsplash('Éole Wind', 'J_vLvj4HOpQ') },
	'marketing-communication': { alt: 'Carnet à spirale vierge, crayons et feuillage sur fond blanc', hint: 'Identité visuelle déclinée', credit: unsplash('Aliona Zahrai', 'sEO5IgIvMRw') },
	'sites-vitrines': { alt: 'Smartphone posé sur une table en bois', hint: 'Site vitrine sur mobile', credit: unsplash('EFFYDESK', 'FURIJcLVg00') },
	'sites-e-commerce': { alt: 'Ordinateur portable argenté sur une surface blanche', hint: 'Boutique en ligne, fiche produit', credit: unsplash('Vandan Patel', 'TPn8jvj4PYo') },
	'sites-sur-mesure': { alt: 'Clavier, smartphone et tasse de café sur un bureau en bois', hint: 'Interface métier', credit: unsplash('Ionela Mat', 'R5M6zS0zRKI') },
	'refonte-site-internet': { alt: 'Ordinateur portable ouvert sur un bureau en bois clair', hint: 'Avant / après', credit: unsplash('Kari Shea', '1SAnrIxw5OY') },
	'maintenance-hebergement': { alt: 'Ordinateur portable argenté sur une surface blanche', hint: 'Suivi technique', credit: unsplash('Vandan Patel', 'TPn8jvj4PYo') },
	'photographie-immobiliere': { alt: 'Cuisine blanche moderne avec îlot en marbre', hint: 'Pièce de vie, verticales droites', credit: unsplash('Jason Briscoe', 'GliaHAJ3_5A') },
	'photographie-culinaire': { alt: 'Filet de poisson grillé sur une sauce verte, vu de dessus', hint: 'Plat en lumière rasante', credit: unsplash('Amy Vann', 'CVQcjon9ULs') },
	'photographie-produits': { alt: 'Bougie dans un pot en verre sur fond blanc, ombre portée', hint: 'Packshot, fond neutre', credit: unsplash('Annie Spratt', 'vrmuFpBOodw') },
	'photographie-aerienne': { alt: 'Vue aérienne d’une grande maison entourée de pelouses', hint: 'Vue oblique d’une propriété', credit: unsplash('Daniel Barnes', 'PyFzygP2eNg') },
	'video-immobiliere': { alt: 'Salon contemporain gris ouvert sur une grande baie vitrée', hint: 'Image extraite d’une visite', credit: unsplash('Prydumano Design', 'vIbxvHj9m9g') },
	'production-video': { alt: 'Caméra de cinéma équipée d’un objectif et d’un moniteur', hint: 'Plateau de tournage', credit: unsplash('Grace Brauteseth', 'JkHT9lhBfNw') },
	'referencement-seo': { alt: 'Vue aérienne d’un village aux toits orange au milieu d’une forêt', hint: 'Résultat de recherche local', credit: unsplash('Paul Pastourmatzis', 'ja_Lrz4VQ4A') },
	'google-ads-sea': { alt: 'Vue aérienne d’un village aux routes sinueuses', hint: 'Annonce sur mobile', credit: unsplash('Vít Luštinec', '2tAXS8rNG7E') },
	'publicite-reseaux-sociaux': { alt: 'Assiettes de cuisine gastronomique dressées sur une table', hint: 'Publicité, format vertical', credit: unsplash('Filipp Romanovski', 'Jo2amZV_Jcw') },
	'communication-digitale': { alt: 'Carnet à spirale vierge, crayons et feuillage sur fond blanc', hint: 'Supports de communication', credit: unsplash('Aliona Zahrai', 'sEO5IgIvMRw') },
	'community-management': { alt: 'Filet de poisson grillé sur une sauce verte, vu de dessus', hint: 'Grille de publications', credit: unsplash('Amy Vann', 'CVQcjon9ULs') },
	'identite-visuelle-branding': { alt: 'Carte vierge posée sur un tissu blanc froissé', hint: 'Logo et papeterie', credit: unsplash('Avtar Singh', 'UfKsb8GF4FA') },
};
