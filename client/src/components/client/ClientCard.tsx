import React from 'react';
import { Client } from '../../types';

interface ClientCardProps {
  client: Client;
}

export function ClientCard({ client }: ClientCardProps) {
  const hasAddress = client.adresse || client.npa || client.ville;

  return (
    <div className="bg-white border border-gray-300 rounded-lg p-4 shadow-sm">
      <h3 className="font-semibold text-slate-800 mb-2">Client sélectionné</h3>
      <div className="text-sm text-slate-600 space-y-1">
        <p className="font-medium text-slate-800">
          {client.nom}
        </p>
        {client.prenom && (
          <p className="text-xs text-slate-500">{client.prenom}</p>
        )}
        {client.adresse && <p>{client.adresse}</p>}
        {(client.npa || client.ville) && (
          <p>
            {client.npa} {client.ville}
          </p>
        )}
        {client.pays && <p>{client.pays}</p>}
        {!hasAddress && (
          <p className="text-orange-600 text-xs mt-2">
            ⚠️ Adresse incomplète - Veuillez la remplir dans Notion
          </p>
        )}
      </div>
    </div>
  );
}
