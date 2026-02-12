// Table fictive aliment → score cortisol (0–100)
export const cortisolMap = {
    // Très bas (0–20)
    eau: 2,
    camomille: 5,
    'thé vert': 8,
    brocoli: 10,
    salade: 12,
    concombre: 7,
    avocat: 15,
    banane: 18,
    riz: 20,

    // Bas-moyen (20–40)
    pomme: 22,
    yaourt: 25,
    pâtes: 28,
    poulet: 30,
    saumon: 32,
    pain: 35,

    // Moyen (40–60)
    fromage: 42,
    chocolat: 48,
    frites: 52,
    burger: 55,
    sushi: 45,
    kebab: 58,
    tacos: 50,

    // Haut (60–80)
    café: 75,
    pizza: 85,
    chips: 68,
    coca: 65,
    bonbon: 62,
    alcool: 72,
    bière: 70,

    // Très haut (80–100)
    redbull: 100,
    monster: 95,
    mcdo: 88,
    'big mac': 90,
    vodka: 82,
    'tequila sunrise': 92,
    nutella: 78,
    gluten: 97,
    lactose: 93,
}

/**
 * Retourne le score pour un aliment donné.
 * Si l'aliment est inconnu, retourne un score aléatoire.
 */
export function getScore(aliment) {
    const key = aliment.toLowerCase().trim()
    if (key in cortisolMap) {
        return cortisolMap[key]
    }
    // Score aléatoire pour aliments inconnus
    return Math.floor(Math.random() * 101)
}
