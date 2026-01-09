import { useState, useMemo } from 'react';
import { Client, InvoiceData, QRBillData } from '../types';
import { CREDITOR_CONFIG } from '../config/creditor';

interface UseQRBillGeneratorReturn {
  selectedClient: Client | null;
  setSelectedClient: (client: Client | null) => void;
  invoiceData: InvoiceData;
  setInvoiceData: (data: InvoiceData) => void;
  qrBillData: QRBillData;
}

export function useQRBillGenerator(): UseQRBillGeneratorReturn {
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [invoiceData, setInvoiceData] = useState<InvoiceData>({
    amount: '',
    reference: '',
    message: '',
  });

  const qrBillData = useMemo<QRBillData>(() => {
    return {
      creditor: CREDITOR_CONFIG,
      debtor: selectedClient,
      amount: invoiceData.amount,
      currency: 'CHF',
      reference: invoiceData.reference,
      message: invoiceData.message,
    };
  }, [selectedClient, invoiceData]);

  return {
    selectedClient,
    setSelectedClient,
    invoiceData,
    setInvoiceData,
    qrBillData,
  };
}
