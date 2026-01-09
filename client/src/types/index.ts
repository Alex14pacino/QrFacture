export interface Client {
  id: string;
  nom: string;
  prenom: string;
  adresse: string;
  npa: string;
  ville: string;
  pays: string;
}

export interface CreditorInfo {
  iban: string;
  name: string;
  street: string;
  postalCode: string;
  city: string;
  country: string;
  additionalInfo?: string;
}

export interface InvoiceData {
  amount: string;
  reference: string;
  message: string;
}

export interface QRBillData {
  creditor: CreditorInfo;
  debtor: Client | null;
  amount: string;
  currency: string;
  reference: string;
  message: string;
}

export interface SwissQRCodeData {
  qrType: string;
  version: string;
  codingType: string;
  iban: string;
  creditorAddressType: string;
  creditorName: string;
  creditorStreet: string;
  creditorBuildingNumber: string;
  creditorPostalCode: string;
  creditorCity: string;
  creditorCountry: string;
  ultimateCreditorAddressType: string;
  ultimateCreditorName: string;
  ultimateCreditorStreet: string;
  ultimateCreditorBuildingNumber: string;
  ultimateCreditorPostalCode: string;
  ultimateCreditorCity: string;
  ultimateCreditorCountry: string;
  amount: string;
  currency: string;
  debtorAddressType: string;
  debtorName: string;
  debtorStreet: string;
  debtorBuildingNumber: string;
  debtorPostalCode: string;
  debtorCity: string;
  debtorCountry: string;
  referenceType: string;
  reference: string;
  additionalInfo: string;
  trailer: string;
  billInfo: string;
}
