import { Client as NotionClient } from '@notionhq/client';
import { Client, NotionClientProperties } from '../types/index.js';

export class NotionService {
  private notion: NotionClient;
  private databaseId: string;

  constructor(apiKey: string, databaseId: string) {
    this.notion = new NotionClient({ auth: apiKey });
    this.databaseId = databaseId;
  }

  async fetchClients(): Promise<Client[]> {
    try {
      const response = await this.notion.databases.query({
        database_id: this.databaseId,
      });

      return response.results
        .map((page) => {
          if (!('properties' in page)) {
            return null;
          }

          const properties = page.properties as unknown as NotionClientProperties;

          const contactName = properties['Contact name']?.title?.[0]?.plain_text || '';
          const company = properties.Company?.rich_text?.[0]?.plain_text || '';
          const adresse = properties['Adresse (rue + numéro)']?.rich_text?.[0]?.plain_text || '';
          const npa = properties['NPA (code postal)']?.rich_text?.[0]?.plain_text || '';
          const ville = properties.Ville?.rich_text?.[0]?.plain_text || '';
          const pays = properties.Pays?.select?.name || 'CH';

          if (!contactName) {
            return null;
          }

          return {
            id: page.id,
            nom: contactName,
            prenom: company || '',
            adresse: adresse || '',
            npa: npa || '',
            ville: ville || '',
            pays: pays || 'CH',
          };
        })
        .filter((client): client is Client => client !== null);
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Erreur lors de la récupération des clients Notion: ${error.message}`);
      }
      throw new Error('Erreur inconnue lors de la récupération des clients Notion');
    }
  }

  async testConnection(): Promise<boolean> {
    try {
      await this.notion.databases.retrieve({ database_id: this.databaseId });
      return true;
    } catch (error) {
      return false;
    }
  }
}
