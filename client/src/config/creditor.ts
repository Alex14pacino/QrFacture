import { CreditorInfo } from '../types';

// ============================================
// CONFIGURATION BÉNÉFICIAIRE - À MODIFIER
// Remplacer les "XXXXX" par vos vraies infos
// ============================================

export const CREDITOR_CONFIG: CreditorInfo = {
  // IBAN du compte (format suisse avec espaces)
  iban: "CH93 0076 2011 6238 5295 7", // IBAN de test

  // Nom du bénéficiaire (entreprise ou particulier)
  name: "Société Test SA", // Nom de test

  // Adresse (rue et numéro)
  street: "Route de la Gare 45", // Adresse de test

  // Code postal
  postalCode: "1003", // Code postal de test

  // Ville
  city: "Lausanne", // Ville de test

  // Pays (code ISO 2 lettres)
  country: "CH",

  // Informations additionnelles (optionnel)
  additionalInfo: "Service comptabilité", // Info de test
};
