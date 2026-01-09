import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Client } from '../types';

/**
 * Génère un PDF A4 avec le QR-bill positionné en bas
 */
export async function generatePDF(
  qrBillElement: HTMLElement,
  client: Client | null
): Promise<void> {
  try {
    const canvas = await html2canvas(qrBillElement, {
      scale: 3,
      backgroundColor: '#ffffff',
      logging: false,
      useCORS: true,
      allowTaint: true,
    });

    const imgData = canvas.toDataURL('image/png');

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pdfWidth = 210;
    const pdfHeight = 297;
    const qrBillHeight = 105;

    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    const yPosition = pdfHeight - qrBillHeight;

    pdf.addImage(imgData, 'PNG', 0, yPosition, imgWidth, imgHeight, undefined, 'FAST');

    pdf.setDrawColor(0, 0, 0);
    pdf.setLineDash([2, 1], 0);
    pdf.line(0, yPosition, pdfWidth, yPosition);

    const fileName = generateFileName(client);
    pdf.save(fileName);
  } catch (error) {
    console.error('Erreur lors de la génération du PDF:', error);
    throw new Error('Impossible de générer le PDF');
  }
}

/**
 * Génère le nom du fichier PDF
 */
function generateFileName(client: Client | null): string {
  const date = new Date().toISOString().split('T')[0];

  if (client) {
    const clientName = `${client.nom}_${client.prenom}`.replace(/\s+/g, '_');
    return `QR-Facture_${clientName}_${date}.pdf`;
  }

  return `QR-Facture_${date}.pdf`;
}
