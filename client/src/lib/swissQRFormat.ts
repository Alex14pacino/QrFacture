import { QRBillData, SwissQRCodeData } from '../types';

/**
 * Formate un IBAN suisse en retirant tous les espaces
 */
export function formatIBAN(iban: string): string {
  return iban.replace(/\s/g, '');
}

/**
 * Valide un IBAN suisse (doit commencer par CH et avoir 21 caractères)
 */
export function validateIBAN(iban: string): boolean {
  const formatted = formatIBAN(iban);
  return formatted.startsWith('CH') && formatted.length === 21;
}

/**
 * Formate un montant pour l'affichage suisse (1'234.56)
 */
export function formatSwissAmount(amount: string): string {
  if (!amount || amount === '0' || amount === '0.00') return '';

  const num = parseFloat(amount);
  if (isNaN(num)) return amount;

  const parts = num.toFixed(2).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, "'");

  return parts.join('.');
}

/**
 * Calcule le checksum modulo 10 récursif pour une référence QR
 */
export function calculateMod10Checksum(reference: string): string {
  const table = [0, 9, 4, 6, 8, 2, 7, 1, 3, 5];
  let carry = 0;

  for (let i = 0; i < reference.length; i++) {
    carry = table[(carry + parseInt(reference[i], 10)) % 10];
  }

  return ((10 - carry) % 10).toString();
}

/**
 * Formate une référence QR (retire les espaces)
 */
export function formatQRReference(reference: string): string {
  return reference.replace(/\s/g, '');
}

/**
 * Valide une référence QR (doit avoir 27 caractères numériques)
 */
export function validateQRReference(reference: string): boolean {
  const formatted = formatQRReference(reference);
  if (formatted.length !== 27) return false;
  if (!/^\d+$/.test(formatted)) return false;

  const checksumProvided = formatted[26];
  const referenceWithoutChecksum = formatted.substring(0, 26);
  const checksumCalculated = calculateMod10Checksum(referenceWithoutChecksum);

  return checksumProvided === checksumCalculated;
}

/**
 * Formate une référence QR avec des espaces pour l'affichage
 * Format: XX XXXXX XXXXX XXXXX XXXXX XXXXX
 */
export function formatQRReferenceDisplay(reference: string): string {
  const formatted = formatQRReference(reference);
  if (formatted.length !== 27) return reference;

  return [
    formatted.substring(0, 2),
    formatted.substring(2, 7),
    formatted.substring(7, 12),
    formatted.substring(12, 17),
    formatted.substring(17, 22),
    formatted.substring(22, 27),
  ].join(' ');
}

/**
 * Génère les données pour le QR-code selon le format Swiss Payment Standard
 */
export function generateSwissQRData(qrBillData: QRBillData): SwissQRCodeData {
  const { creditor, debtor, amount, currency, reference, message } = qrBillData;

  const formattedAmount = amount && parseFloat(amount) > 0 ? parseFloat(amount).toFixed(2) : '';

  return {
    qrType: 'SPC',
    version: '0200',
    codingType: '1',
    iban: formatIBAN(creditor.iban),
    creditorAddressType: 'S',
    creditorName: creditor.name,
    creditorStreet: creditor.street,
    creditorBuildingNumber: '',
    creditorPostalCode: creditor.postalCode,
    creditorCity: creditor.city,
    creditorCountry: creditor.country,
    ultimateCreditorAddressType: '',
    ultimateCreditorName: '',
    ultimateCreditorStreet: '',
    ultimateCreditorBuildingNumber: '',
    ultimateCreditorPostalCode: '',
    ultimateCreditorCity: '',
    ultimateCreditorCountry: '',
    amount: formattedAmount,
    currency,
    debtorAddressType: debtor ? 'S' : '',
    debtorName: debtor ? `${debtor.prenom} ${debtor.nom}` : '',
    debtorStreet: debtor?.adresse || '',
    debtorBuildingNumber: '',
    debtorPostalCode: debtor?.npa || '',
    debtorCity: debtor?.ville || '',
    debtorCountry: debtor?.pays || '',
    referenceType: reference ? 'QRR' : 'NON',
    reference: reference ? formatQRReference(reference) : '',
    additionalInfo: message || '',
    trailer: 'EPD',
    billInfo: '',
  };
}

/**
 * Convertit les données Swiss QR en chaîne de caractères pour le QR-code
 */
export function swissQRDataToString(data: SwissQRCodeData): string {
  return [
    data.qrType,
    data.version,
    data.codingType,
    data.iban,
    data.creditorAddressType,
    data.creditorName,
    data.creditorStreet,
    data.creditorBuildingNumber,
    data.creditorPostalCode,
    data.creditorCity,
    data.creditorCountry,
    data.ultimateCreditorAddressType,
    data.ultimateCreditorName,
    data.ultimateCreditorStreet,
    data.ultimateCreditorBuildingNumber,
    data.ultimateCreditorPostalCode,
    data.ultimateCreditorCity,
    data.ultimateCreditorCountry,
    data.amount,
    data.currency,
    data.debtorAddressType,
    data.debtorName,
    data.debtorStreet,
    data.debtorBuildingNumber,
    data.debtorPostalCode,
    data.debtorCity,
    data.debtorCountry,
    data.referenceType,
    data.reference,
    data.additionalInfo,
    data.trailer,
    data.billInfo,
  ].join('\n');
}
