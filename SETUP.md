# Guide de Configuration Rapide

## 📦 Installation

### 1. Installer toutes les dépendances

```bash
npm run install:all
```

Cette commande installe les dépendances pour le projet root, le client et le serveur.

## 🔧 Configuration

### 2. Créer le fichier d'environnement

```bash
cp .env.example .env
```

### 3. Configurer Notion

#### A. Créer une intégration Notion

1. Aller sur https://www.notion.so/my-integrations
2. Cliquer sur **"+ New integration"**
3. Nom: `QR-Bill Generator`
4. **Copier le token** (commence par `secret_...`)

#### B. Préparer votre database Notion

Votre database doit avoir ces colonnes :

| Nom de la propriété | Type         | Description                    |
|---------------------|--------------|--------------------------------|
| **Nom**             | Title        | Nom de famille                 |
| **Prénom**          | Rich Text    | Prénom du client               |
| **Adresse**         | Rich Text    | Rue et numéro                  |
| **NPA**             | Rich Text    | Code postal                    |
| **Ville**           | Rich Text    | Ville                          |
| **Pays**            | Select       | Code pays (CH, FR, etc.)       |

#### C. Connecter la database à l'intégration

1. Ouvrir votre database dans Notion
2. Cliquer sur **"•••"** (en haut à droite)
3. Cliquer sur **"Add connections"**
4. Sélectionner votre intégration **"QR-Bill Generator"**

#### D. Récupérer l'ID de la database

L'URL de votre database ressemble à :
```
https://www.notion.so/workspace/abc123def456...?v=...
                              ^^^^^^^^^^^^^^^^
                              Votre DATABASE_ID
```

### 4. Remplir le fichier .env

Éditer `.env` à la racine du projet :

```env
# Server
NOTION_API_KEY=secret_votre_token_ici
NOTION_DATABASE_ID=abc123def456...
PORT=3001

# Client
VITE_API_URL=http://localhost:3001
```

### 5. Configurer vos informations de bénéficiaire

**⚠️ IMPORTANT**: Éditer `client/src/config/creditor.ts`

Remplacer **TOUS les XXXXX** par vos vraies informations :

```typescript
export const CREDITOR_CONFIG = {
  iban: "CH61 3000 0001 1900 6937 5",  // Votre IBAN complet
  name: "Ma Société SA",                // Votre nom/société
  street: "Rue du Commerce 12",         // Votre adresse
  postalCode: "1000",                   // Votre NPA
  city: "Lausanne",                     // Votre ville
  country: "CH",                        // Code pays
  additionalInfo: "",                   // Info optionnelle
};
```

## 🚀 Lancement

### Mode développement

```bash
npm run dev
```

Cela démarre :
- **Client** : http://localhost:5173
- **Serveur** : http://localhost:3001

### Lancement séparé (si besoin)

```bash
# Terminal 1 - Serveur
npm run dev:server

# Terminal 2 - Client
npm run dev:client
```

## ✅ Vérification

1. Ouvrir http://localhost:5173
2. Vérifier que les clients s'affichent dans le dropdown
3. Sélectionner un client
4. Remplir le montant (ex: 1401.00)
5. Remplir la référence QR (27 chiffres)
6. Vérifier que le QR-bill s'affiche
7. Télécharger le PDF
8. Scanner le QR-code avec une app bancaire

## 🐛 Dépannage

### Erreur "Cannot connect to Notion"

- Vérifier que le token Notion est valide
- Vérifier que le DATABASE_ID est correct
- Vérifier que la database est connectée à l'intégration

### Les clients n'apparaissent pas

- Vérifier que la database a les bonnes colonnes (Nom, Prénom, etc.)
- Vérifier que les colonnes ont le bon type
- Vérifier qu'il y a au moins un client dans la database

### Le QR-code ne scan pas

- Vérifier que l'IBAN est valide (format suisse, 21 caractères)
- Vérifier que la référence QR fait exactement 27 chiffres
- Vérifier que le checksum est correct (dernier chiffre)
- Vérifier que toutes les infos bénéficiaire sont remplies dans `creditor.ts`

### Erreur TypeScript

```bash
cd client
npm run build
```

Si des erreurs persistent, vérifier que tous les packages sont installés :

```bash
cd client && npm install
cd ../server && npm install
```

## 📝 Format de référence QR

La référence QR doit avoir **exactement 27 chiffres** :

```
XX XXXXX XXXXX XXXXX XXXXX XXXXX
```

Exemple : `02 28255 56690 08912 05759 10061`

Le dernier chiffre est un **checksum** calculé avec l'algorithme modulo 10 récursif.

L'application peut le calculer automatiquement si vous entrez 26 chiffres.

## 🏦 Conformité Swiss Payment Standard

Cette application génère des QR-bills conformes au **standard SIX Group v2.2** :

- ✅ Format SPC (Swiss Payment Code) UTF-8
- ✅ QR-code 46x46mm avec croix suisse 7x7mm
- ✅ Bulletin de versement 210x105mm
- ✅ Level de correction d'erreur M
- ✅ Compatible avec toutes les apps bancaires suisses

## 📞 Support

Pour toute question, consulter le README.md principal.
