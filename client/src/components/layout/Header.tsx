import React from 'react';

export function Header() {
  return (
    <header className="bg-slate-800 text-white py-6 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3">
          <svg
            className="w-8 h-8"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="32" height="32" fill="#FF0000" />
            <rect x="13" y="7" width="6" height="18" fill="white" />
            <rect x="7" y="13" width="18" height="6" fill="white" />
          </svg>
          <div>
            <h1 className="text-2xl font-bold">Générateur QR-Facture Suisse</h1>
            <p className="text-sm text-slate-300">
              Conforme au standard SIX Group v2.2
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
