import { Client } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

/**
 * Récupère la liste des clients depuis l'API Notion
 */
export async function fetchClients(): Promise<Client[]> {
  try {
    const response = await fetch(`${API_URL}/api/clients`);

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const clients = await response.json();
    return clients;
  } catch (error) {
    console.error('Erreur lors de la récupération des clients:', error);
    throw new Error(
      'Impossible de récupérer les clients. Vérifiez que le serveur est démarré et que la configuration Notion est correcte.'
    );
  }
}

/**
 * Vérifie la santé de l'API
 */
export async function checkAPIHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_URL}/api/health`);
    const data = await response.json();
    return data.status === 'ok';
  } catch (error) {
    return false;
  }
}
