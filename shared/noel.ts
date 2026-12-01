// Le guide de Noël à Lille : l'essentiel pratique, ce qu'il faut goûter, les
// traditions du Nord et des anecdotes d'histoire. Contenu éditorial fixe (traduit
// par shared/i18n), lisible sans connexion : utile aux visiteurs sans forfait.

import type { DiscoverIcon } from './discover';
import { tx } from './i18n';

export interface GuideItem {
  icon: DiscoverIcon;
  title: string;
  text: string;
  /** Recherche Google pour trouver où le goûter. */
  query?: string;
}

export const NOEL_INTRO = tx(
  'De mi-novembre au 30 décembre, Lille sort ses lumières : chalets place Rihour, grande roue sur la Grand-Place, vitrines du Vieux-Lille et odeur de gaufres. Voici tout ce qu’il faut savoir pour en profiter comme un Lillois.',
);

/** Avant d'y aller : dates, accès, affluence. */
export const NOEL_ESSENTIALS: GuideItem[] = [
  {
    icon: 'calendar-outline',
    title: tx('Quand ?'),
    text: tx('Le marché de Noël s’installe place Rihour de mi-novembre au 30 décembre ; la grande roue tourne sur la Grand-Place pendant les fêtes. Dates et horaires exacts sur le site de l’office de tourisme.'),
  },
  {
    icon: 'people-outline',
    title: tx('Éviter la foule'),
    text: tx('Le samedi et en fin d’après-midi, c’est la foule : venez en semaine ou en début de journée.'),
  },
  {
    icon: 'train-outline',
    title: tx('En train ou en métro'),
    text: tx('Le marché est à 10 min à pied des gares Lille-Flandres et Lille-Europe ; métro ligne 1, station Rihour.'),
  },
  {
    icon: 'car-outline',
    title: tx('En voiture'),
    text: tx('En voiture, évitez l’hyper-centre : garez-vous dans un parking relais et prenez le métro.'),
  },
  {
    icon: 'time-outline',
    title: tx('Le bon moment'),
    text: tx('Venez à la tombée de la nuit, vers 17 h : les illuminations s’allument, et la vue depuis la grande roue est la plus belle.'),
  },
  {
    icon: 'cellular-outline',
    title: tx('Sans connexion'),
    text: tx('Ce guide reste lisible sans connexion : pratique si vous n’avez pas de forfait à l’étranger.'),
  },
];

/** Les saveurs de Noël dans le Nord. */
export const NOEL_FOOD: GuideItem[] = [
  {
    icon: 'cafe-outline',
    title: tx('Le vin chaud'),
    text: tx('Rouge, épicé à la cannelle et à l’orange : on le boit en flânant entre les chalets.'),
  },
  {
    icon: 'cafe-outline',
    title: tx('La gaufre de Méert'),
    text: tx('Fine, ovale, fourrée de vanille de Madagascar : la spécialité de la maison Méert, rue Esquermoise, depuis 1761.'),
    query: tx('Méert'),
  },
  {
    icon: 'cafe-outline',
    title: tx('Le merveilleux'),
    text: tx('Meringue, crème fouettée et copeaux de chocolat : un nuage né en Flandre, devenu star des pâtisseries lilloises.'),
    query: tx('merveilleux'),
  },
  {
    icon: 'gift-outline',
    title: tx('La coquille de Noël'),
    text: tx('Une brioche en forme d’Enfant Jésus emmailloté, parfois aux raisins, qu’on mange au petit-déjeuner de Noël.'),
    query: tx('boulangerie'),
  },
  {
    icon: 'gift-outline',
    title: tx('Spéculoos et pain d’épices'),
    text: tx('Biscuits à la cassonade et aux épices, pains d’épices au miel : les douceurs de la Saint-Nicolas.'),
  },
  {
    icon: 'beer-outline',
    title: tx('La bière de Noël'),
    text: tx('Chaque hiver, les brasseurs du Nord sortent une bière de Noël, plus ronde et épicée : demandez-la au comptoir.'),
    query: tx('bar à bières'),
  },
];

/** Le saviez-vous ? Anecdotes d'histoire et traditions. */
export const NOEL_FACTS: { title: string; text: string }[] = [
  {
    title: tx('Saint Nicolas passe avant le Père Noël'),
    text: tx('Dans le Nord et en Belgique, les enfants reçoivent friandises et cadeaux le 6 décembre, de saint Nicolas, patron des écoliers, accompagné du Père Fouettard.'),
  },
  {
    title: tx('Lille vient de « l’île »'),
    text: tx('La ville est née sur une île au milieu des marais de la Deûle : « l’Isle », devenue Lille. En flamand, on dit toujours Rijsel.'),
  },
  {
    title: tx('Flamande, bourguignonne, espagnole… puis française'),
    text: tx('Lille n’est devenue française qu’en 1667, quand Louis XIV l’a prise après un siège de neuf jours. D’où ses façades flamandes.'),
  },
  {
    title: tx('La Vieille Bourse, 24 maisons en une'),
    text: tx('Construite en 1652-1653, elle réunit 24 maisons identiques autour d’une cour où bouquinistes et joueurs d’échecs se retrouvent encore.'),
  },
  {
    title: tx('La Déesse tient une mèche allumée'),
    text: tx('La colonne de la Grand-Place célèbre la résistance au siège autrichien de 1792. La statue brandit le boutefeu qui servait à allumer les canons.'),
  },
  {
    title: tx('La Grand-Place a un autre nom'),
    text: tx('Officiellement, c’est la place du Général-de-Gaulle, en hommage à l’enfant du pays, né à Lille en 1890.'),
  },
  {
    title: tx('Une cathédrale de 145 ans de travaux'),
    text: tx('Notre-Dame-de-la-Treille a été commencée en 1854 et achevée en 1999, avec une façade contemporaine en marbre translucide.'),
  },
  {
    title: tx('Un beffroi classé à l’Unesco'),
    text: tx('Avec ses 104 m, le beffroi de l’Hôtel de Ville est l’un des plus hauts de France ; il est inscrit au patrimoine mondial depuis 2005.'),
  },
  {
    title: tx('L’hymne de Lille est une berceuse'),
    text: tx('« Le P’tit Quinquin », chanson en patois écrite en 1853 par Alexandre Desrousseaux, raconte une dentellière qui berce son enfant. Les Lillois la chantent encore.'),
  },
  {
    title: tx('Méert, la gaufre du Général'),
    text: tx('Ouverte en 1761, la maison Méert a gardé son décor du XIXe siècle. Charles de Gaulle en aurait été un fidèle client.'),
  },
];

/** Prolonger les fêtes dans la région. */
export const NOEL_BEYOND: GuideItem[] = [
  {
    icon: 'train-outline',
    title: tx('Arras'),
    text: tx('Son marché de Noël sur la Grand-Place, entourée de façades flamandes, est l’un des plus grands du Nord : à moins d’une heure de train.'),
  },
  {
    icon: 'train-outline',
    title: tx('Bruxelles'),
    text: tx('Les « Plaisirs d’hiver » et la Grand-Place illuminée, à environ 35 min en train depuis Lille-Europe.'),
  },
];
