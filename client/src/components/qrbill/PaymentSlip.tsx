import React from 'react';
import { QRBillData } from '../../types';
import { formatSwissAmount, formatQRReferenceDisplay } from '../../lib/swissQRFormat';

interface PaymentSlipProps {
  qrBillData: QRBillData;
  section: 'receipt' | 'payment';
}

export function PaymentSlip({ qrBillData, section }: PaymentSlipProps) {
  const { creditor, debtor, amount, currency, reference, message } = qrBillData;

  const isReceipt = section === 'receipt';
  const titleSize = isReceipt ? 'text-[11pt]' : 'text-[11pt]';
  const textSize = isReceipt ? 'text-[8pt]' : 'text-[10pt]';
  const amountSize = isReceipt ? 'text-[10pt]' : 'text-[10pt]';

  return (
    <div className={`font-swiss ${textSize}`}>
      <div className={`${titleSize} font-bold mb-2`}>
        {isReceipt ? 'Récépissé' : 'Section paiement'}
      </div>

      <div className="space-y-3">
        <div>
          <div className={`${titleSize} font-bold mb-1`}>Compte / Payable à</div>
          <div className="leading-tight">
            <div>{creditor.iban}</div>
            <div>{creditor.name}</div>
            <div>{creditor.street}</div>
            <div>
              {creditor.postalCode} {creditor.city}
            </div>
          </div>
        </div>

        {reference && (
          <div>
            <div className={`${titleSize} font-bold mb-1`}>Référence</div>
            <div className="leading-tight break-all">{formatQRReferenceDisplay(reference)}</div>
          </div>
        )}

        {debtor && (
          <div>
            <div className={`${titleSize} font-bold mb-1`}>Payable par</div>
            <div className="leading-tight">
              <div>
                {debtor.prenom} {debtor.nom}
              </div>
              {debtor.adresse && <div>{debtor.adresse}</div>}
              <div>
                {debtor.npa} {debtor.ville}
              </div>
            </div>
          </div>
        )}

        {!debtor && !isReceipt && (
          <div>
            <div className={`${titleSize} font-bold mb-1`}>Payable par (nom/adresse)</div>
            <div className="border border-black mt-1" style={{ height: '60px' }}></div>
          </div>
        )}

        <div className="flex gap-4">
          <div>
            <div className={`${titleSize} font-bold mb-1`}>Monnaie</div>
            <div className={amountSize}>{currency}</div>
          </div>
          <div>
            <div className={`${titleSize} font-bold mb-1`}>Montant</div>
            <div className={`${amountSize} font-bold`}>
              {amount ? formatSwissAmount(amount) : ''}
            </div>
          </div>
        </div>

        {message && !isReceipt && (
          <div>
            <div className={`${titleSize} font-bold mb-1`}>Informations supplémentaires</div>
            <div className="leading-tight">{message}</div>
          </div>
        )}
      </div>
    </div>
  );
}
