import QRCode from 'qrcode';
import { QRBillData } from '../types';
import { generateSwissQRData, swissQRDataToString } from './swissQRFormat';

/**
 * Génère une image QR-code au format Data URL
 */
export async function generateQRCode(qrBillData: QRBillData): Promise<string> {
  const swissQRData = generateSwissQRData(qrBillData);
  const qrString = swissQRDataToString(swissQRData);

  try {
    const qrCodeDataUrl = await QRCode.toDataURL(qrString, {
      errorCorrectionLevel: 'M',
      margin: 4,
      width: 640,
      color: {
        dark: '#000000',
        light: '#FFFFFF',
      },
    });

    return qrCodeDataUrl;
  } catch (error) {
    console.error('Erreur lors de la génération du QR-code:', error);
    throw new Error('Impossible de générer le QR-code');
  }
}

/**
 * Génère un QR-code avec la croix suisse superposée
 */
export async function generateQRCodeWithCross(
  qrBillData: QRBillData,
  swissCrossSvg: string
): Promise<string> {
  const qrCodeDataUrl = await generateQRCode(qrBillData);

  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      reject(new Error('Impossible de créer le contexte canvas'));
      return;
    }

    const qrImage = new Image();
    qrImage.onload = () => {
      canvas.width = qrImage.width;
      canvas.height = qrImage.height;

      ctx.drawImage(qrImage, 0, 0);

      const crossImg = new Image();
      crossImg.onload = () => {
        const crossSize = qrImage.width * 0.16;
        const x = (qrImage.width - crossSize) / 2;
        const y = (qrImage.height - crossSize) / 2;

        ctx.fillStyle = 'white';
        ctx.fillRect(x - 2, y - 2, crossSize + 4, crossSize + 4);

        ctx.drawImage(crossImg, x, y, crossSize, crossSize);

        resolve(canvas.toDataURL('image/png'));
      };

      crossImg.onerror = () => {
        resolve(qrCodeDataUrl);
      };

      crossImg.src = swissCrossSvg;
    };

    qrImage.onerror = () => {
      reject(new Error('Erreur lors du chargement du QR-code'));
    };

    qrImage.src = qrCodeDataUrl;
  });
}
