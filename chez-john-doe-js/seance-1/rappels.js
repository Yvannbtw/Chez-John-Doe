function nomsDesPlats(liste) {
  return liste.map((plat) => plat.nom);
}

function platsDisponibles(liste) {
  return liste.filter((plat) => plat.disponible);
}

function trouverPlat(liste, id) {
  return liste.find((plat) => plat.id === id);
}

function boissons(liste) {
  return liste.filter((plat) => plat.categorie === "boisson").map((plat) => plat.nom);
}

function ilYaDesPlatsEpices(liste) {
  return liste.some((plat) => plat.epice);
}

function prixTotal(liste) {
  return liste.reduce((somme, plat) => somme + plat.prix, 0);
}

function nombreParCategorie(liste) {
  return liste.reduce((comptes, plat) => {
    comptes[plat.categorie] ??= 0; // la catégorie n'existe pas encore : on la met à 0
    comptes[plat.categorie] += 1;
    return comptes; // on renvoie l'objet à chaque tour
  }, {});
}

function trierPar(liste, critere) {
  return [...liste].sort((a, b) => critere(a) - critere(b)); // [...liste] : copie, l'original reste intact
}

function compterSi(liste, condition) {
  let compteur = 0;
  for (const element of liste) {
    if (condition(element)) compteur++;
  }
  return compteur;
}