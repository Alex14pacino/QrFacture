import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Client } from '../../types';
import { ClientCard } from './ClientCard';

interface ClientSelectorProps {
  clients: Client[];
  selectedClient: Client | null;
  onClientSelect: (client: Client | null) => void;
}

export function ClientSelector({ clients, selectedClient, onClientSelect }: ClientSelectorProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const filteredClients = useMemo(() => {
    if (!searchTerm) return clients;

    const term = searchTerm.toLowerCase();
    return clients.filter(
      (client) =>
        client.nom.toLowerCase().includes(term) ||
        client.prenom.toLowerCase().includes(term) ||
        client.ville.toLowerCase().includes(term)
    );
  }, [clients, searchTerm]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setIsOpen(true);
    setHighlightedIndex(-1);
  };

  const handleClientSelect = (client: Client) => {
    onClientSelect(client);
    const displayName = client.prenom ? `${client.nom} (${client.prenom})` : client.nom;
    setSearchTerm(displayName);
    setIsOpen(false);
    setHighlightedIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen) {
      if (e.key === 'ArrowDown') {
        setIsOpen(true);
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev < filteredClients.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        break;
      case 'Enter':
        e.preventDefault();
        if (highlightedIndex >= 0 && highlightedIndex < filteredClients.length) {
          handleClientSelect(filteredClients[highlightedIndex]);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;
    }
  };

  const getDisplayText = (client: Client) => {
    const displayName = client.prenom ? `${client.nom} (${client.prenom})` : client.nom;
    const location = client.ville || client.npa || '';
    return location ? `${displayName} - ${location}` : displayName;
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Sélection du client</h2>

        <div className="relative" ref={wrapperRef}>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Rechercher et sélectionner un client
          </label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800"
            placeholder="Tapez un nom, société ou ville..."
            value={searchTerm}
            onChange={handleInputChange}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
          />

          {isOpen && filteredClients.length > 0 && (
            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
              {filteredClients.map((client, index) => (
                <div
                  key={client.id}
                  className={`px-3 py-2 cursor-pointer ${
                    index === highlightedIndex
                      ? 'bg-slate-100'
                      : 'hover:bg-gray-50'
                  } ${selectedClient?.id === client.id ? 'bg-slate-50 font-medium' : ''}`}
                  onClick={() => handleClientSelect(client)}
                  onMouseEnter={() => setHighlightedIndex(index)}
                >
                  {getDisplayText(client)}
                </div>
              ))}
            </div>
          )}

          {isOpen && searchTerm && filteredClients.length === 0 && (
            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg p-3 text-sm text-gray-500">
              Aucun client trouvé
            </div>
          )}
        </div>

        {selectedClient && (
          <button
            onClick={() => {
              onClientSelect(null);
              setSearchTerm('');
            }}
            className="mt-2 text-sm text-slate-600 hover:text-slate-800 underline"
          >
            Effacer la sélection
          </button>
        )}
      </div>

      {selectedClient && <ClientCard client={selectedClient} />}
    </div>
  );
}
