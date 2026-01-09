import React, { useState, useEffect } from 'react';
import { InvoiceData } from '../../types';
import { Input } from '../ui/Input';
import {
  formatSwissAmount,
  formatQRReference,
  validateQRReference,
  formatQRReferenceDisplay,
  calculateMod10Checksum,
} from '../../lib/swissQRFormat';

interface InvoiceFormProps {
  invoiceData: InvoiceData;
  onInvoiceDataChange: (data: InvoiceData) => void;
}

export function InvoiceForm({ invoiceData, onInvoiceDataChange }: InvoiceFormProps) {
  const [amountError, setAmountError] = useState('');
  const [referenceError, setReferenceError] = useState('');

  useEffect(() => {
    if (invoiceData.amount) {
      const amount = parseFloat(invoiceData.amount);
      if (isNaN(amount) || amount <= 0) {
        setAmountError('Le montant doit être un nombre positif');
      } else {
        setAmountError('');
      }
    } else {
      setAmountError('');
    }
  }, [invoiceData.amount]);

  useEffect(() => {
    const formatted = formatQRReference(invoiceData.reference);
    if (formatted && formatted.length > 0) {
      if (formatted.length !== 27) {
        setReferenceError('La référence QR doit contenir exactement 27 chiffres');
      } else if (!/^\d+$/.test(formatted)) {
        setReferenceError('La référence QR ne doit contenir que des chiffres');
      } else if (!validateQRReference(formatted)) {
        setReferenceError('Checksum invalide (dernier chiffre incorrect)');
      } else {
        setReferenceError('');
      }
    } else {
      setReferenceError('');
    }
  }, [invoiceData.reference]);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onInvoiceDataChange({ ...invoiceData, amount: e.target.value });
  };

  const handleReferenceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\s/g, '');

    if (value.length > 27) {
      value = value.substring(0, 27);
    }

    onInvoiceDataChange({ ...invoiceData, reference: value });
  };

  const handleGenerateChecksum = () => {
    const formatted = formatQRReference(invoiceData.reference);
    if (formatted.length === 26) {
      const checksum = calculateMod10Checksum(formatted);
      onInvoiceDataChange({ ...invoiceData, reference: formatted + checksum });
    }
  };

  const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    let value = e.target.value;
    if (value.length > 140) {
      value = value.substring(0, 140);
    }
    onInvoiceDataChange({ ...invoiceData, message: value });
  };

  const displayReference = invoiceData.reference
    ? formatQRReferenceDisplay(invoiceData.reference)
    : '';

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">Détails de la facture</h2>

      <div className="space-y-4">
        <Input
          label="Montant (CHF)"
          type="text"
          placeholder="1401.00"
          value={invoiceData.amount}
          onChange={handleAmountChange}
          error={amountError}
          helperText={
            invoiceData.amount && !amountError
              ? `Format suisse: ${formatSwissAmount(invoiceData.amount)} CHF`
              : undefined
          }
        />

        <div>
          <Input
            label="Référence QR (27 chiffres)"
            type="text"
            placeholder="02 28255 56690 08912 05759 10061"
            value={displayReference}
            onChange={handleReferenceChange}
            error={referenceError}
            helperText="Format: XX XXXXX XXXXX XXXXX XXXXX XXXXX"
          />
          {formatQRReference(invoiceData.reference).length === 26 && (
            <button
              type="button"
              onClick={handleGenerateChecksum}
              className="mt-2 text-sm text-slate-600 hover:text-slate-800 underline"
            >
              Ajouter le checksum automatiquement
            </button>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">
            Message additionnel (optionnel)
          </label>
          <textarea
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 resize-none"
            rows={3}
            placeholder="Information complémentaire..."
            value={invoiceData.message}
            onChange={handleMessageChange}
            maxLength={140}
          />
          <p className="text-sm text-gray-500">{invoiceData.message.length}/140 caractères</p>
        </div>
      </div>
    </div>
  );
}
