import { Component } from '@angular/core';

// accueil.component.ts
@Component({ standalone: true,
template: `
<h1>🏠 Bienvenue sur CatalogueApp !</h1>
<p>Navigation Angular 21 — Séance 4</p>
`
})
export class Accueil {}
// produits.component.ts — provisoire (complété en Exercice 2)
@Component({ standalone: true,
template: `<h1>🏠 Liste des Produits</h1><p>Contenu à venir...</p>`
})
export class Produits {}
// page-introuvable.component.ts
@Component({ standalone: true,
template: `
<h1>🏠 404 — Page introuvable</h1>
<p>L'URL demandée n'existe pas.</p>
<a routerLink="/accueil">Retour à l'accueil</a>
`
})
export class PageIntrouvable {}