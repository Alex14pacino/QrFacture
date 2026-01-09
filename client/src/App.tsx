import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { Header } from './components/layout/Header';
import { ClientSelector } from './components/client/ClientSelector';
import { InvoiceForm } from './components/invoice/InvoiceForm';
import { QRBillPreview } from './components/qrbill/QRBillPreview';
import { LoadingSpinner } from './components/ui/LoadingSpinner';
import { useNotionClients } from './hooks/useNotionClients';
import { useQRBillGenerator } from './hooks/useQRBillGenerator';

function App() {
  const { clients, loading, error } = useNotionClients();
  const { selectedClient, setSelectedClient, invoiceData, setInvoiceData, qrBillData } =
    useQRBillGenerator();

  const [swissCrossSvg, setSwissCrossSvg] = useState<string>('');

  useEffect(() => {
    fetch('/swiss-cross.svg')
      .then((response) => response.text())
      .then((svg) => {
        const blob = new Blob([svg], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        setSwissCrossSvg(url);
      })
      .catch((err) => {
        console.error('Erreur lors du chargement de la croix suisse:', err);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <LoadingSpinner size="lg" text="Chargement des clients..." />
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-red-800 mb-2">Erreur de connexion</h2>
            <p className="text-red-700">{error}</p>
            <p className="text-sm text-red-600 mt-2">
              Assurez-vous que le serveur est démarré et que la configuration Notion est correcte.
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-right" />
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <ClientSelector
              clients={clients}
              selectedClient={selectedClient}
              onClientSelect={setSelectedClient}
            />

            <InvoiceForm invoiceData={invoiceData} onInvoiceDataChange={setInvoiceData} />
          </div>

          <div>
            {swissCrossSvg && (
              <QRBillPreview qrBillData={qrBillData} swissCrossSvg={swissCrossSvg} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
