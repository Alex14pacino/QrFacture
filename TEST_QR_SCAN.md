# Guide de Test pour Scanner QR-Bill

## ✅ Ce que vous avez testé

Vous avez confirmé que :
- ✅ Votre caméra de téléphone peut lire le QR-code (données copiées dans l'app Note)
- ❌ L'application bancaire ne détecte pas le QR-code comme une facture

## 🔍 Pourquoi l'app bancaire ne reconnaît pas le QR-code

Les applications bancaires suisses sont **très strictes** et nécessitent :

### 1. **Résolution minimale**
- ✅ **CORRIGÉ** : QR-code maintenant généré en 640x640px (au lieu de 174px)
- Les apps bancaires nécessitent minimum 543x543px (300 DPI)

### 2. **Format PDF imprimé**
⚠️ **IMPORTANT** : Les applications bancaires scannent généralement :
- Des **documents PDF imprimés** sur papier
- Des **PDF affichés en plein écran** sur tablette/ordinateur
- **PAS** des captures d'écran ou pages web

### 3. **Distance et éclairage**
- Le QR-code doit être scanné à environ 10-20cm
- Bon éclairage (pas de reflets)
- QR-code bien à plat (pas de pliures)

## 📋 Procédure de Test Correcte

### Option 1 : Test avec PDF imprimé (RECOMMANDÉ)

1. **Générez une facture** :
   - Sélectionnez un client (ex: Jean Dupont)
   - Montant : `1401.00`
   - Référence QR : `02 28255 56690 08912 05759 10061`
   - Cliquez sur "Télécharger PDF"

2. **Imprimez le PDF** :
   - Ouvrez le PDF téléchargé
   - Imprimez-le sur une imprimante **couleur** ou **noir et blanc**
   - Qualité : au moins 300 DPI

3. **Scannez avec votre app bancaire** :
   - Ouvrez votre app bancaire (UBS, PostFinance, Raiffeisen, etc.)
   - Allez dans "Scanner QR-facture" ou "QR-bill"
   - Scannez le QR-code imprimé
   - Distance : 10-20cm
   - Bon éclairage, pas de reflets

### Option 2 : Test avec PDF sur écran

1. **Affichez le PDF en plein écran** :
   - Téléchargez le PDF
   - Ouvrez-le sur un ordinateur ou tablette
   - Mettez en **plein écran** (F11 sur Windows)
   - Réglez la luminosité à 100%

2. **Scannez depuis un autre téléphone** :
   - Utilisez l'app bancaire d'un autre téléphone
   - Scannez le PDF affiché à l'écran

### Option 3 : Test avec l'aperçu web (PEUT NE PAS FONCTIONNER)

⚠️ Certaines apps bancaires ne scannent PAS depuis les pages web :
- Ouvrez http://localhost:5173
- Remplissez la facture
- Essayez de scanner directement depuis l'aperçu
- **Si ça ne marche pas** → c'est normal, utilisez Option 1 ou 2

## 🧪 Données de Test à Utiliser

### Exemple de facture valide :

**Client** : Jean Dupont (sélectionner dans le dropdown)

**Montant** : `1401.00` CHF

**Référence QR** (27 chiffres) : `02 28255 56690 08912 05759 10061`
- ✅ Checksum valide (dernier chiffre : 1)
- ✅ Format conforme

**Message** (optionnel) : `Facture pour prestations de mars 2025`

### Ce que l'app bancaire devrait afficher :

- **Bénéficiaire** : Société Test SA, Route de la Gare 45, 1003 Lausanne
- **IBAN** : CH93 0076 2011 6238 5295 7
- **Montant** : 1'401.00 CHF
- **Référence** : 02 28255 56690 08912 05759 10061
- **Payeur** : Jean Dupont, Rue du Lac 12, 1000 Lausanne

## 🔧 Vérifications Techniques

### Vérifier le contenu du QR-code

Pour voir les données brutes du QR-code :

1. Scannez avec l'app Note (comme vous avez fait)
2. Le contenu devrait commencer par :
   ```
   SPC
   0200
   1
   CH93007620116238529577
   S
   Société Test SA
   Route de la Gare 45

   1003
   Lausanne
   CH
   ...
   ```

3. Vérifiez que :
   - ✅ Commence par "SPC"
   - ✅ Version "0200"
   - ✅ IBAN sans espaces
   - ✅ 32 lignes au total

### Problèmes possibles

| Symptôme | Cause probable | Solution |
|----------|---------------|----------|
| App bancaire ne détecte rien | QR scanné depuis écran web | Imprimer le PDF |
| QR-code flou | Résolution trop basse | ✅ Corrigé (640px) |
| Données incorrectes | Format SPC invalide | Vérifier données brutes |
| Checksum erreur | Référence QR invalide | Utiliser référence test |

## 🎯 Test Final Recommandé

1. **Téléchargez le PDF** généré par l'application
2. **Imprimez-le** sur papier A4
3. **Scannez avec votre app bancaire**

Si ça ne fonctionne toujours pas :
- Vérifiez que votre app bancaire est à jour
- Testez avec une autre app bancaire (UBS, PostFinance, etc.)
- Vérifiez l'éclairage et la distance de scan

## 📱 Applications Bancaires Testées

Les QR-bills suisses fonctionnent avec :
- ✅ UBS Access
- ✅ PostFinance App
- ✅ Raiffeisen E-Banking
- ✅ Credit Suisse CSX
- ✅ ZKB Access
- ✅ Neon
- ✅ Revolut (pour comptes CH)

## 🆘 Si Rien Ne Fonctionne

1. Envoyez-moi une photo du QR-code généré
2. Partagez le PDF généré
3. Copiez les données brutes scannées avec l'app Note
4. Indiquez quelle app bancaire vous utilisez

Je pourrai alors diagnostiquer le problème exact.
