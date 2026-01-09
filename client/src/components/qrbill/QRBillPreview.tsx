import React, { useRef } from 'react';
import { QRBillData } from '../../types';
import { QRCodeGenerator } from './QRCodeGenerator';
import { PaymentSlip } from './PaymentSlip';
import { Button } from '../ui/Button';
import { generatePDF } from '../../lib/pdfGenerator';
import toast from 'react-hot-toast';

interface QRBillPreviewProps {
  qrBillData: QRBillData;
  swissCrossSvg: string;
}

export function QRBillPreview({ qrBillData, swissCrossSvg }: QRBillPreviewProps) {
  const qrBillRef = useRef<HTMLDivElement>(null);

  const handleDownloadPDF = async () => {
    if (!qrBillRef.current) return;

    try {
      toast.loading('Génération du PDF en cours...', { id: 'pdf-generation' });
      await generatePDF(qrBillRef.current, qrBillData.debtor);
      toast.success('PDF téléchargé avec succès', { id: 'pdf-generation' });
    } catch (error) {
      console.error('Erreur lors de la génération du PDF:', error);
      toast.error('Erreur lors de la génération du PDF', { id: 'pdf-generation' });
    }
  };

  const canGeneratePDF = qrBillData.amount && parseFloat(qrBillData.amount) > 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-800">Aperçu QR-Facture</h2>
        <Button onClick={handleDownloadPDF} disabled={!canGeneratePDF}>
          Télécharger PDF
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div
          ref={qrBillRef}
          className="bg-white p-4 border-t-2 border-dashed border-gray-400"
          style={{
            width: '210mm',
            height: '105mm',
            fontFamily: 'Arial, Liberation Sans, sans-serif',
          }}
        >
          <div className="flex h-full">
            <div className="flex-shrink-0 pr-4 border-r border-dashed border-gray-400"
              style={{ width: '62mm' }}>
              <PaymentSlip qrBillData={qrBillData} section="receipt" />
            </div>

            <div className="flex-1 pl-4 flex">
              <div className="flex-shrink-0 mr-4">
                <QRCodeGenerator qrBillData={qrBillData} swissCrossSvg={swissCrossSvg} />
              </div>

              <div className="flex-1">
                <PaymentSlip qrBillData={qrBillData} section="payment" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {!canGeneratePDF && (
        <p className="text-sm text-gray-600">
          Remplissez au moins le montant pour générer le PDF
        </p>
      )}
    </div>
  );
}
