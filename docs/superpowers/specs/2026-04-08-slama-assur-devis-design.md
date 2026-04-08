# Slama Assur — Site de Devis d'Assurance

**Date :** 2026-04-08
**Type :** Site web front-end uniquement
**Stack :** HTML/CSS/JS vanilla — fichier unique, zéro dépendance

---

## 1. Vue d'ensemble

Site web pour l'agence **Slama Assur** permettant aux clients de :
- Obtenir une estimation de prix en temps réel pour 4 produits d'assurance
- Générer un récapitulatif imprimable / PDF
- Envoyer une demande de devis à l'agent (simulation côté client)

Pas de back-office. Pas de base de données. Tout fonctionne côté client.

---

## 2. Architecture

Fichier unique `index.html` contenant HTML + CSS + JS.

```
index.html
├── Header (logo Slama Assur + nav)
├── Hero (accroche + CTA)
├── Navigation produits (4 onglets)
│   ├── Auto
│   ├── Habitation
│   ├── Santé
│   └── Vie
├── Zone formulaire (dynamique selon onglet)
│   ├── Champs spécifiques au produit
│   ├── Sidebar estimation temps réel
│   └── Boutons action
├── Zone récapitulatif
│   ├── Détail du calcul ligne par ligne
│   ├── Bouton Imprimer / PDF
│   └── Bouton Envoyer la demande
└── Footer (coordonnées, mentions légales)
```

### Flux utilisateur
1. Page d'accueil → hero + 4 produits
2. Clic sur un produit → formulaire dédié
3. Remplissage → estimation temps réel dans la sidebar
4. Clic "Voir le récapitulatif" → détail complet du calcul
5. Imprimer/PDF ou "Envoyer la demande" → confirmation visuelle

---

## 3. Formulaires & Barèmes

### 3.1 Auto

**Champs :**
- Nom, prénom, date de naissance
- Date d'obtention du permis
- Marque/modèle véhicule, année
- Puissance fiscale (CV)
- Énergie : essence / diesel / électrique / hybride
- Usage : personnel / professionnel / mixte
- Km/an
- Coefficient bonus-malus (0.50 à 3.50, défaut 1.00)
- Formule : tiers / tiers+ / tous risques

**Barème :**
- Base mensuelle : tiers 30€, tiers+ 45€, tous risques 65€
- Coefficient bonus-malus appliqué directement
- Puissance : <6CV ×1.0, 6-10CV ×1.3, >10CV ×1.6
- Jeune conducteur (<3 ans de permis) : ×1.5
- Énergie : diesel ×1.1, électrique ×0.85, autres ×1.0
- Usage : pro ×1.2, mixte ×1.1, personnel ×1.0

### 3.2 Habitation

**Champs :**
- Nom, prénom
- Adresse
- Type : appartement / maison
- Surface (m²)
- Nombre de pièces
- Statut : propriétaire / locataire
- Formule : essentielle / confort / premium

**Barème :**
- Base mensuelle : essentielle 15€, confort 25€, premium 40€
- Surface : ×1.0 par tranche de 50m² (ex: 120m² → ×2.4)
- Maison : ×1.3
- Propriétaire : ×1.1

### 3.3 Santé

**Champs :**
- Nom, prénom, date de naissance
- Régime : salarié / TNS / retraité
- Nombre d'adultes (1-2)
- Nombre d'enfants (0-6)
- Niveau : économique / équilibré / premium

**Barème :**
- Base mensuelle par adulte : économique 35€, équilibré 55€, premium 90€
- Enfant : 50% du tarif adulte
- Âge >50 ans : ×1.3, >65 ans : ×1.5
- TNS : ×1.2, retraité : ×1.4

### 3.4 Vie

**Champs :**
- Nom, prénom, date de naissance
- Fumeur : oui / non
- Capital souhaité (€)
- Durée du contrat (années)
- Bénéficiaire (texte libre)

**Barème :**
- Base : 0.05% du capital par mois
- Âge >40 : ×1.3, >55 : ×1.8, >65 : ×2.5
- Fumeur : ×1.5

**Mention obligatoire sur chaque devis :** "Estimation indicative. Le tarif définitif sera confirmé par votre conseiller Slama Assur."

---

## 4. Identité visuelle

### Palette
- Bleu marine : `#1a2744` (confiance, sérieux)
- Doré : `#c8a45a` (premium, accent)
- Blanc : `#ffffff`
- Gris clair : `#f4f5f7` (fond sections)
- Texte : `#2d3748`

### Typographie
- Police : Inter (Google Fonts)
- Titres : 700 (bold)
- Corps : 400 (regular)

### Layout responsive
- **Desktop (>1024px) :** formulaire 2 colonnes + sidebar estimation sticky à droite
- **Tablette (768-1024px) :** 1 colonne + estimation en dessous
- **Mobile (<768px) :** tout empilé, onglets scrollables horizontalement

### Micro-interactions
- Fade transition entre onglets (300ms)
- Prix estimé pulse quand il change (scale animation)
- Validation temps réel : bordure verte (valide) / rouge (erreur)
- Boutons CTA : hover doré lumineux

---

## 5. Fonctionnalités techniques

### Estimation temps réel
- Chaque champ déclenche un recalcul via événements `input`/`change`
- Le prix s'affiche dans la sidebar avec détail des multiplicateurs actifs
- Animation subtile quand le montant change

### Récapitulatif
- Affiche toutes les infos saisies + détail du calcul
- Chaque ligne : libellé + valeur + multiplicateur appliqué
- Total mensuel et annuel mis en avant

### Impression / PDF
- CSS `@media print` dédié : masque header/footer/nav, affiche uniquement le récapitulatif
- Bouton déclenche `window.print()`

### Envoi de demande (simulé)
- Affiche une modale de confirmation : "Votre demande a été envoyée à Slama Assur. Un conseiller vous contactera sous 24h."
- Pas d'envoi réel (pas de back-end)

### Validation
- Champs obligatoires marqués visuellement
- Validation côté client avant affichage du récapitulatif
- Messages d'erreur inline sous chaque champ invalide
