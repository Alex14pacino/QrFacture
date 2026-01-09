import express, { Request, Response } from 'express';
import { NotionService } from '../services/notionService.js';
import { Client } from '../types/index.js';

// Clients de test pour le mode fallback
const TEST_CLIENTS: Client[] = [
  {
    id: '1',
    nom: 'Dupont',
    prenom: 'Jean',
    adresse: 'Rue du Lac 12',
    npa: '1000',
    ville: 'Lausanne',
    pays: 'CH',
  },
  {
    id: '2',
    nom: 'Martin',
    prenom: 'Sophie',
    adresse: 'Avenue de la Gare 25',
    npa: '1950',
    ville: 'Sion',
    pays: 'CH',
  },
  {
    id: '3',
    nom: 'Bernard',
    prenom: 'Pierre',
    adresse: 'Chemin des Alpes 8',
    npa: '1820',
    ville: 'Montreux',
    pays: 'CH',
  },
  {
    id: '4',
    nom: 'Dubois',
    prenom: 'Marie',
    adresse: 'Route du Village 33',
    npa: '1260',
    ville: 'Nyon',
    pays: 'CH',
  },
  {
    id: '5',
    nom: 'Petit',
    prenom: 'Luc',
    adresse: 'Rue de la Poste 17',
    npa: '1200',
    ville: 'Genève',
    pays: 'CH',
  },
];

export function createNotionRouter(notionService: NotionService): express.Router {
  const router = express.Router();

  router.get('/clients', async (req: Request, res: Response) => {
    try {
      const clients = await notionService.fetchClients();
      res.json(clients);
    } catch (error) {
      console.error('Erreur API /clients:', error);
      console.log('⚠️  Notion non disponible - Utilisation de clients de test');
      // Retourner des clients de test au lieu d'une erreur
      res.json(TEST_CLIENTS);
    }
  });

  router.get('/health', async (req: Request, res: Response) => {
    try {
      const isConnected = await notionService.testConnection();
      if (isConnected) {
        res.json({ status: 'ok', notion: 'connected' });
      } else {
        res.status(503).json({ status: 'error', notion: 'disconnected' });
      }
    } catch (error) {
      res.status(503).json({
        status: 'error',
        message: error instanceof Error ? error.message : 'Erreur inconnue',
      });
    }
  });

  return router;
}
