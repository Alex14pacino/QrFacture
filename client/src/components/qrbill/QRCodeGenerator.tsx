import React, { useEffect, useState } from 'react';
import { QRBillData } from '../../types';
import { generateQRCodeWithCross } from '../../lib/qrCodeData';

interface QRCodeGeneratorProps {
  qrBillData: QRBillData;
  swissCrossSvg: string;
}

export function QRCodeGenerator({ qrBillData, swissCrossSvg }: QRCodeGeneratorProps) {
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    let mounted = true;

    const generateQR = async () => {
      try {
        setError('');
        const url = await generateQRCodeWithCross(qrBillData, swissCrossSvg);
        if (mounted) {
          setQrCodeUrl(url);
        }
      } catch (err) {
        if (mounted) {
          setError('Erreur lors de la génération du QR-code');
          console.error(err);
        }
      }
    };

    generateQR();

    return () => {
      mounted = false;
    };
  }, [qrBillData, swissCrossSvg]);

  if (error) {
    return (
      <div className="flex items-center justify-center bg-gray-100 border-2 border-black"
        style={{ width: '174px', height: '174px' }}>
        <p className="text-xs text-red-600">{error}</p>
      </div>
    );
  }

  if (!qrCodeUrl) {
    return (
      <div className="flex items-center justify-center bg-gray-100 border-2 border-black"
        style={{ width: '174px', height: '174px' }}>
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-800"></div>
      </div>
    );
  }

  return (
    <div className="border-2 border-black" style={{ width: '174px', height: '174px' }}>
      <img src={qrCodeUrl} alt="QR-code Swiss Payment" className="w-full h-full" />
    </div>
  );
}
