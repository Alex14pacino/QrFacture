# Notes de Sécurité

## Vulnérabilités NPM Audit

Lors de l'installation des dépendances, npm audit signale quelques vulnérabilités :

### 1. jsPDF / dompurify (Moderate/Critical)
- **Package** : jspdf@2.5.1 dépend de dompurify <3.2.4
- **Impact** : Potentiel XSS si du HTML malveillant est passé à jsPDF
- **Risque réel** : **Très faible** - nous ne passons pas de HTML utilisateur à jsPDF
- **Mitigation** : Notre code contrôle entièrement le contenu généré pour le PDF

### 2. esbuild / Vite (Moderate)
- **Package** : vite@5.x dépend de esbuild <=0.24.2
- **Impact** : Le serveur de développement peut être vulnérable à des requêtes non autorisées
- **Risque réel** : **Aucun en production** - esbuild n'est utilisé qu'en développement
- **Mitigation** : Le serveur de développement ne doit jamais être exposé publiquement

## Recommandations

### Pour l'utilisation actuelle
✅ L'application est **sûre à utiliser** dans son état actuel car :
1. Le code ne traite pas de HTML utilisateur non sanitisé
2. Les vulnérabilités affectent principalement le mode développement
3. Toutes les entrées utilisateur sont validées et contrôlées

### Pour la production
Si vous déployez en production :

1. **Build l'application** :
   ```bash
   npm run build
   ```
   Le build de production n'inclut pas les dépendances de développement vulnérables.

2. **Variables d'environnement** :
   - Ne jamais exposer `.env` publiquement
   - Utiliser un gestionnaire de secrets (Azure Key Vault, AWS Secrets Manager, etc.)

3. **Serveur de développement** :
   - **Ne JAMAIS** exposer `npm run dev` sur internet
   - Utiliser uniquement en local (localhost)

### Si vous souhaitez résoudre les warnings

#### Option 1 : Mettre à jour avec breaking changes (non recommandé)
```bash
cd client
npm audit fix --force
```
⚠️ Cela peut casser l'application (versions majeures)

#### Option 2 : Attendre les mises à jour (recommandé)
- Attendre que jsPDF mette à jour dompurify
- Attendre que Vite mette à jour esbuild
- Les vulnérabilités sont mineures et n'affectent pas notre usage

#### Option 3 : Alternatives de packages
Si vraiment nécessaire, on pourrait remplacer :
- jsPDF → pdfmake ou react-pdf
- Mais jsPDF fonctionne parfaitement pour notre cas d'usage

## Validation Sécurité

### Ce que l'application valide ✅
- ✅ IBAN format (21 caractères, commence par CH)
- ✅ Référence QR format (27 chiffres exactement)
- ✅ Référence QR checksum (modulo 10 récursif)
- ✅ Montant positif
- ✅ Message limité à 140 caractères
- ✅ Pas d'injection SQL possible (Notion API)
- ✅ CORS configuré sur le serveur

### Bonnes pratiques respectées ✅
- ✅ TypeScript strict mode (typage fort)
- ✅ Validation côté client ET serveur
- ✅ Pas de eval() ou dangerouslySetInnerHTML
- ✅ Gestion d'erreurs complète
- ✅ Pas de secrets dans le code
- ✅ .env dans .gitignore

## Conformité RGPD / Données

### Données traitées
L'application traite :
- Noms et adresses des clients (depuis Notion)
- Montants et références de factures
- Aucune donnée bancaire sensible (pas de numéros de carte, etc.)

### Stockage
- **Client** : Aucune donnée persistée (tout en mémoire)
- **Serveur** : Aucune base de données (proxy vers Notion)
- **Notion** : Les données clients sont dans votre database Notion

### Recommandations RGPD
Si vous utilisez des données personnelles de clients :
1. Avoir une base légale (contrat, consentement, etc.)
2. Informer les clients de l'utilisation
3. Sécuriser l'accès à Notion
4. Limiter l'accès à l'application aux personnes autorisées

## Conclusion

L'application est **prête à l'emploi** dans son état actuel. Les vulnérabilités signalées par npm audit sont :
- Mineures dans notre contexte d'usage
- Principalement en mode développement
- N'affectent pas la sécurité de la génération de QR-bills

Pour une utilisation professionnelle normale, **aucune action requise**.
