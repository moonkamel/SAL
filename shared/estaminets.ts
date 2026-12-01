// Rubrique « Estaminets » : la taverne flamande, ce qu'on y mange et y boit.
// Contenu éditorial fixe (traduit par shared/i18n), lisible sans connexion.

import { tx } from './i18n';

export interface EstaminetItem {
  name: string;
  text: string;
  /** Recherche Google pour trouver où en manger / en boire. */
  query?: string;
}

export const ESTAMINET_INTRO = tx(
  'L’estaminet, c’est le café-restaurant populaire de la Flandre : poutres, carrelage, objets chinés, grandes tablées et cuisine du Nord mijotée à la bière. On y vient pour manger copieux, boire une bière locale et jouer aux jeux flamands.',
);

export const ESTAMINET_DISHES: EstaminetItem[] = [
  {
    name: tx('Le welsh'),
    text: tx('Pain de mie, jambon et cheddar fondu à la bière, gratiné au four, souvent avec un œuf et des frites. Venu du pays de Galles, adopté par le Nord.'),
    query: tx('welsh'),
  },
  {
    name: tx('La carbonade flamande'),
    text: tx('Bœuf mijoté longuement dans la bière brune, avec du pain d’épices et de la cassonade : fondant et légèrement sucré.'),
    query: tx('carbonade flamande'),
  },
  {
    name: tx('Le potjevleesch'),
    text: tx('« Petit pot de viande » en flamand : terrine froide de poulet, lapin, porc et veau en gelée, servie avec des frites.'),
    query: tx('potjevleesch'),
  },
  {
    name: tx('La tarte au maroilles'),
    text: tx('Le maroilles, fromage au lait de vache à croûte orangée de l’Avesnois, à l’odeur puissante et au goût plus doux qu’on ne croit.'),
    query: tx('tarte au maroilles'),
  },
  {
    name: tx('Les chicons au gratin'),
    text: tx('Dans le Nord, l’endive s’appelle chicon : roulée dans du jambon et gratinée à la béchamel.'),
  },
  {
    name: tx('La tarte au sucre'),
    text: tx('Une pâte briochée nappée de vergeoise, le sucre de betterave du Nord, et de crème : le dessert de grand-mère.'),
  },
];

export const ESTAMINET_DRINKS: EstaminetItem[] = [
  {
    name: tx('La bière du Nord'),
    text: tx('Ambrée, blonde ou brune, souvent de garde : demandez la bière locale du moment, brassée dans la région.'),
    query: tx('bar à bières'),
  },
  {
    name: tx('Le genièvre'),
    text: tx('Eau-de-vie de grains parfumée aux baies de genièvre, distillée dans le Nord depuis des siècles, à Wambrechies notamment.'),
  },
  {
    name: tx('Le café chicorée'),
    text: tx('La racine de chicorée torréfiée, mélangée ou non au café : la boisson chaude historique du Nord.'),
  },
];

export const ESTAMINET_TIPS: string[] = [
  tx('Réservez le vendredi et le samedi soir : les bons estaminets du Vieux-Lille sont vite complets.'),
  tx('Les portions sont copieuses : un plat suffit souvent, gardez une place pour la tarte au sucre.'),
  tx('Les jeux flamands en bois (billard Nicolas, jeu de la grenouille) sont faits pour être essayés : demandez les règles.'),
  tx('Activez « Ouvert le dimanche » : beaucoup de restaurants ferment ce jour-là, pas tous les estaminets.'),
];
