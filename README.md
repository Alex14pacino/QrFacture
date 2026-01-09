# Swiss QR-Bill Generator

Application web complète pour générer des factures QR suisses conformes au standard SIX Group v2.2, avec intégration Notion pour la gestion des clients.

## 🚀 Fonctionnalités

- ✅ Connexion à une database Notion pour récupérer les clients
- ✅ Sélection de client avec recherche
- ✅ Formulaire de facture avec validation (montant, référence QR)
- ✅ Génération de QR-code conforme au Swiss Payment Standard
- ✅ Preview en temps réel du bulletin de versement
- ✅ Export PDF A4 avec QR-bill positionné correctement
- ✅ QR-code scannable par toutes les applications bancaires suisses

## 📋 Prérequis

- Node.js 20+
- npm
- Compte Notion avec API key
- Une database Notion configurée (voir structure ci-dessous)

## 🛠️ Installation

### 1. Installer les dépendances

```bash
npm run install:all
```

### 2. Configuration Notion

#### Créer une intégration Notion :
1. Aller sur https://www.notion.so/my-integrations
2. Cliquer sur "+ New integration"
3. Donner un nom (ex: "QR-Bill Generator")
4. Copier le "Internal Integration Token"

#### Créer/Configurer votre database Notion :
La database doit avoir ces propriétés (colonnes) :
- **Nom** (title) : Nom de famille du client
- **Prénom** (rich_text) : Prénom du client
- **Adresse** (rich_text) : Rue et numéro
- **NPA** (rich_text) : Code postal
- **Ville** (rich_text) : Ville
- **Pays** (select) : Code pays (CH par défaut)

#### Connecter la database à votre intégration :
1. Ouvrir votre database Notion
2. Cliquer sur "•••" en haut à droite
3. Cliquer sur "Add connections"
4. Sélectionner votre intégration

#### Récupérer l'ID de la database :
L'URL de votre database ressemble à :
```
https://www.notion.so/workspace/xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx?v=...
                              ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
                              C'est votre DATABASE_ID
```

### 3. Configuration de l'environnement

```bash
cp .env.example .env
```

Éditer `.env` et remplir :
```env
NOTION_API_KEY=secret_votre_token_ici
NOTION_DATABASE_ID=votre_database_id_ici
PORT=3001
VITE_API_URL=http://localhost:3001
```

### 4. Configuration du bénéficiaire (IMPORTANT)

Éditer `client/src/config/creditor.ts` et remplacer tous les **XXXXX** par vos vraies informations :

```typescript
export const CREDITOR_CONFIG = {
  iban: "CH61 3000 0001 1900 6937 5", // Votre IBAN
  name: "Votre Nom/Société",
  street: "Rue du Commerce 12",
  postalCode: "1000",
  city: "Lausanne",
  country: "CH",
  additionalInfo: "",
};
```

## 🎯 Utilisation

### Développement

```bash
npm run dev
```

- Client : http://localhost:5173
- Server : http://localhost:3001

### Production

```bash
npm run build
```

Les fichiers buildés seront dans :
- `client/dist/` - Frontend
- `server/dist/` - Backend

## 📖 Guide d'utilisation

1. **Ouvrir l'application** : Aller sur http://localhost:5173
2. **Sélectionner un client** : Choisir dans le dropdown (données depuis Notion)
3. **Remplir la facture** :
   - Montant en CHF (ex: 1401.00)
   - Référence QR (27 chiffres)
   - Message optionnel
4. **Vérifier le preview** : Le QR-bill s'affiche en temps réel
5. **Télécharger le PDF** : Cliquer sur "Télécharger PDF"
6. **Imprimer et donner au client** : Le QR-code est scannable par n'importe quelle app bancaire suisse

## 🔍 Format de la référence QR

La référence QR doit contenir **exactement 27 chiffres** au format :
```
XX XXXXX XXXXX XXXXX XXXXX XXXXX
```

Exemple : `02 28255 56690 08912 05759 10061`

Le dernier chiffre est un checksum calculé selon l'algorithme modulo 10 récursif.

## 🏦 Swiss Payment Standard Compliance

Cette application génère des QR-bills conformes au standard SIX Group v2.2 :
- Format SPC (Swiss Payment Code) UTF-8
- QR-code : 46x46mm avec croix suisse 7x7mm
- Dimensions bulletin : 210x105mm (détachable)
- Level de correction d'erreur : M
- Compatible avec toutes les apps bancaires suisses

## 📁 Structure du projet

```
/
├── client/          # React + Vite + TypeScript
│   ├── src/
│   │   ├── components/   # Composants React
│   │   ├── hooks/        # Custom hooks
│   │   ├── lib/          # Logique métier (QR, PDF)
│   │   ├── types/        # Types TypeScript
│   │   └── config/       # Configuration bénéficiaire
│   └── package.json
├── server/          # Express + Notion API
│   ├── src/
│   │   ├── routes/       # API routes
│   │   ├── services/     # Notion service
│   │   └── types/        # Types TypeScript
│   └── package.json
└── package.json     # Scripts root
```

## 🛠️ Stack technique

- **Frontend** : React 18.2 + TypeScript 5.x + Vite 5.x
- **Backend** : Node.js 20 + Express 4.x
- **Styling** : Tailwind CSS 3.x
- **PDF** : jsPDF 2.x + html2canvas
- **QR-Code** : qrcode 1.5.x
- **API** : Notion API (@notionhq/client)

## 🐛 Dépannage

### Le serveur ne démarre pas
- Vérifier que le `.env` existe et contient les bonnes valeurs
- Vérifier que le token Notion est valide
- Vérifier que la database est bien connectée à l'intégration

### Les clients n'apparaissent pas
- Vérifier que la database a les bonnes propriétés (Nom, Prénom, etc.)
- Vérifier les permissions de l'intégration Notion
- Ouvrir la console navigateur pour voir les erreurs

### Le QR-code ne scan pas
- Vérifier que l'IBAN est valide (format suisse CH + 19 caractères)
- Vérifier que la référence QR fait exactement 27 chiffres
- Vérifier que le montant est positif
- Vérifier que toutes les infos bénéficiaire sont remplies dans `creditor.ts`

### Erreur TypeScript
```bash
cd client && npm run build
cd server && npm run build
```

## 📝 License

Propriétaire - Usage interne uniquement

## 🤝 Support

Pour toute question, créer une issue sur le repository.
