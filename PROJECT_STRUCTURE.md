# Structure Complète du Projet

## 📂 Arborescence

```
Projet_facoleur/
├── client/                              # Application React frontend
│   ├── public/
│   │   └── swiss-cross.svg             # Logo croix suisse
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   └── Header.tsx          # En-tête de l'application
│   │   │   ├── client/
│   │   │   │   ├── ClientSelector.tsx  # Sélection client avec recherche
│   │   │   │   └── ClientCard.tsx      # Affichage des infos client
│   │   │   ├── invoice/
│   │   │   │   └── InvoiceForm.tsx     # Formulaire montant/référence
│   │   │   ├── qrbill/
│   │   │   │   ├── QRBillPreview.tsx   # Aperçu bulletin complet
│   │   │   │   ├── QRCodeGenerator.tsx # Génération QR avec croix
│   │   │   │   └── PaymentSlip.tsx     # Section récépissé/paiement
│   │   │   └── ui/
│   │   │       ├── Button.tsx          # Bouton réutilisable
│   │   │       ├── Input.tsx           # Input avec label/erreur
│   │   │       ├── Select.tsx          # Select avec label/erreur
│   │   │       └── LoadingSpinner.tsx  # Indicateur de chargement
│   │   ├── hooks/
│   │   │   ├── useNotionClients.ts     # Hook fetch clients Notion
│   │   │   └── useQRBillGenerator.ts   # Hook gestion state QR-bill
│   │   ├── lib/
│   │   │   ├── api.ts                  # Appels API backend
│   │   │   ├── qrCodeData.ts           # Génération QR-code
│   │   │   ├── pdfGenerator.ts         # Export PDF avec jsPDF
│   │   │   └── swissQRFormat.ts        # Format Swiss Payment Standard
│   │   ├── types/
│   │   │   └── index.ts                # Types TypeScript
│   │   ├── config/
│   │   │   └── creditor.ts             # ⚠️ CONFIG BÉNÉFICIAIRE (XXXXX)
│   │   ├── App.tsx                     # Composant principal
│   │   ├── main.tsx                    # Point d'entrée React
│   │   └── index.css                   # Styles globaux Tailwind
│   ├── index.html                      # Template HTML
│   ├── package.json                    # Dépendances client
│   ├── tsconfig.json                   # Config TypeScript
│   ├── tsconfig.node.json              # Config TS pour Vite
│   ├── vite.config.ts                  # Config Vite
│   ├── tailwind.config.js              # Config Tailwind CSS
│   └── postcss.config.js               # Config PostCSS
│
├── server/                              # API Express backend
│   ├── src/
│   │   ├── routes/
│   │   │   └── notion.ts               # Routes API Notion
│   │   ├── services/
│   │   │   └── notionService.ts        # Service Notion API
│   │   ├── types/
│   │   │   └── index.ts                # Types TypeScript serveur
│   │   └── index.ts                    # Point d'entrée Express
│   ├── package.json                    # Dépendances serveur
│   └── tsconfig.json                   # Config TypeScript serveur
│
├── .env.example                         # Template variables d'env
├── .gitignore                          # Fichiers à ignorer par Git
├── package.json                        # Scripts root (dev, build)
├── README.md                           # Documentation principale
├── SETUP.md                            # Guide de configuration rapide
└── PROJECT_STRUCTURE.md                # Ce fichier
```

## 🎯 Fichiers Clés à Configurer

### 1. `.env` (à créer depuis `.env.example`)
```env
NOTION_API_KEY=secret_votre_token_ici
NOTION_DATABASE_ID=votre_database_id_ici
PORT=3001
VITE_API_URL=http://localhost:3001
```

### 2. `client/src/config/creditor.ts` ⚠️ IMPORTANT
**Remplacer TOUS les XXXXX par vos vraies informations**

```typescript
export const CREDITOR_CONFIG = {
  iban: "XXXXX XXXXX XXXXX XXXXX XXXXX",
  name: "XXXXX",
  street: "XXXXX",
  postalCode: "XXXXX",
  city: "XXXXX",
  country: "CH",
  additionalInfo: "",
};
```

## 📊 Stack Technique

### Frontend (client/)
- **React 18.2** - Framework UI
- **TypeScript 5.x** - Typage statique
- **Vite 5.x** - Build tool rapide
- **Tailwind CSS 3.x** - Styling utility-first
- **qrcode 1.5.x** - Génération QR-code
- **jsPDF 2.x** - Génération PDF
- **html2canvas 1.4.x** - Capture HTML vers canvas
- **react-hot-toast 2.4.x** - Notifications

### Backend (server/)
- **Node.js 20+** - Runtime JavaScript
- **Express 4.x** - Framework API
- **@notionhq/client 2.2.x** - SDK Notion API
- **TypeScript 5.x** - Typage statique
- **cors 2.8.x** - Gestion CORS
- **dotenv 16.3.x** - Variables d'environnement

## 🔄 Flux de Données

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND                             │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────────┐   │
│  │   Client     │─▶│   Invoice    │─▶│   QR-Bill       │   │
│  │   Selector   │  │   Form       │  │   Preview       │   │
│  └──────────────┘  └──────────────┘  └─────────────────┘   │
│         │                 │                    │            │
│         │                 │                    ▼            │
│         │                 │          ┌─────────────────┐    │
│         │                 │          │  PDF Generator  │    │
│         │                 │          └─────────────────┘    │
│         ▼                 ▼                                 │
│  ┌───────────────────────────────────────────────────┐     │
│  │              State Management                      │     │
│  │  - useNotionClients()                             │     │
│  │  - useQRBillGenerator()                           │     │
│  └───────────────────────────────────────────────────┘     │
│                         │                                   │
└─────────────────────────┼───────────────────────────────────┘
                          │
               API GET /api/clients
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                       BACKEND                               │
│  ┌──────────────┐    ┌─────────────────────────────┐       │
│  │   Express    │───▶│   NotionService             │       │
│  │   Routes     │    │   - fetchClients()          │       │
│  └──────────────┘    │   - testConnection()        │       │
│                      └─────────────────────────────┘       │
│                                  │                          │
│                                  ▼                          │
│                      ┌──────────────────────┐              │
│                      │   Notion API         │              │
│                      │   Database           │              │
│                      └──────────────────────┘              │
└─────────────────────────────────────────────────────────────┘
```

## 🎨 Composants UI Hiérarchie

```
App
├── Header
└── Main
    ├── ClientSelector
    │   ├── Input (recherche)
    │   ├── Select (dropdown)
    │   └── ClientCard
    ├── InvoiceForm
    │   ├── Input (montant)
    │   ├── Input (référence)
    │   └── TextArea (message)
    └── QRBillPreview
        ├── Button (download PDF)
        ├── QRCodeGenerator
        └── PaymentSlip
            ├── PaymentSlip (récépissé)
            └── PaymentSlip (paiement)
```

## 📦 Commandes NPM

### Root
```bash
npm run dev              # Lance client + serveur
npm run dev:client       # Lance uniquement client
npm run dev:server       # Lance uniquement serveur
npm run install:all      # Installe toutes les dépendances
npm run build            # Build client + serveur
```

### Client (cd client/)
```bash
npm run dev              # Dev server Vite (port 5173)
npm run build            # Build production
npm run preview          # Preview build
```

### Server (cd server/)
```bash
npm run dev              # Dev server avec tsx watch
npm run build            # Compile TypeScript
npm run start            # Lance serveur compilé
```

## 🔍 Points de Validation

### Avant de lancer
- [ ] `.env` existe et contient les clés Notion
- [ ] `creditor.ts` ne contient AUCUN "XXXXX"
- [ ] Database Notion a les bonnes colonnes
- [ ] Database connectée à l'intégration Notion

### Au lancement
- [ ] Serveur démarre sur port 3001
- [ ] Client démarre sur port 5173
- [ ] Clients Notion s'affichent dans dropdown
- [ ] Sélection client fonctionne
- [ ] QR-bill preview s'affiche
- [ ] QR-code avec croix suisse visible
- [ ] PDF se télécharge

### Tests manuels
- [ ] Scanner QR avec app bancaire
- [ ] Toutes les infos sont correctes dans l'app
- [ ] Montant correct (format suisse 1'234.56)
- [ ] Référence QR valide (27 chiffres)
- [ ] PDF imprimable en bonne qualité

## 🏗️ Architecture Technique

### Swiss QR-Code Generation
`client/src/lib/swissQRFormat.ts`
- Format SPC (Swiss Payment Code) v2.2
- Encoding UTF-8
- Structure 32 lignes selon specs SIX Group
- Validation IBAN, référence QR, checksum

### QR-Code avec Croix
`client/src/lib/qrCodeData.ts`
- Génération QR avec library `qrcode`
- Error correction level M
- Superposition croix suisse 7x7mm centrée
- Canvas manipulation pour fusion

### PDF Generation
`client/src/lib/pdfGenerator.ts`
- Conversion HTML → Canvas (html2canvas)
- Canvas → PDF (jsPDF)
- Format A4 (210 x 297mm)
- QR-bill positionné à 105mm du bas
- Ligne de perforation simulée

### API Backend
`server/src/`
- Express REST API
- Middleware CORS pour dev local
- Service abstraction pour Notion
- Error handling et validation

## 📝 Standards Respectés

### Swiss Payment Standard v2.2 (SIX Group)
- ✅ Format QR-code : 46x46mm
- ✅ Croix suisse : 7x7mm centrée
- ✅ Zone silencieuse : 5mm
- ✅ Bulletin : 210x105mm
- ✅ Police : Arial/Liberation Sans
- ✅ Tailles texte conformes
- ✅ Structure données SPC exacte

### Code Quality
- ✅ TypeScript strict mode
- ✅ Pas de types `any`
- ✅ Interfaces partagées
- ✅ Fonctions pures
- ✅ Composants fonctionnels
- ✅ Custom hooks
- ✅ Error handling complet

## 🚀 Prêt pour Production

Pour déployer en production :

1. **Build**
   ```bash
   npm run build
   ```

2. **Client** (client/dist/)
   - Servir avec Nginx, Apache, ou CDN
   - Configurer VITE_API_URL vers URL production

3. **Server** (server/dist/)
   - Déployer sur Node.js server
   - Configurer variables d'environnement
   - Utiliser process manager (PM2)

4. **Variables d'environnement**
   - Ne JAMAIS commiter `.env`
   - Utiliser secrets management (Azure Key Vault, AWS Secrets, etc.)

## 📧 Support

Pour toute question technique, consulter :
- README.md (documentation complète)
- SETUP.md (guide rapide)
- Code comments dans les fichiers sources
