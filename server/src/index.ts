import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { NotionService } from './services/notionService.js';
import { createNotionRouter } from './routes/notion.js';

dotenv.config({ path: '../.env' });

const app = express();
const PORT = process.env.PORT || 3001;

const NOTION_API_KEY = process.env.NOTION_API_KEY;
const NOTION_DATABASE_ID = process.env.NOTION_DATABASE_ID;

if (!NOTION_API_KEY || !NOTION_DATABASE_ID) {
  console.error('❌ ERREUR: Variables d\'environnement manquantes');
  console.error('Assurez-vous que .env contient NOTION_API_KEY et NOTION_DATABASE_ID');
  process.exit(1);
}

app.use(cors());
app.use(express.json());

const notionService = new NotionService(NOTION_API_KEY, NOTION_DATABASE_ID);

app.use('/api', createNotionRouter(notionService));

app.get('/', (req, res) => {
  res.json({
    name: 'Swiss QR-Bill Generator API',
    version: '1.0.0',
    endpoints: {
      clients: 'GET /api/clients',
      health: 'GET /api/health',
    },
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
  console.log(`📊 API disponible sur http://localhost:${PORT}/api`);
  console.log(`🔗 Notion Database ID: ${NOTION_DATABASE_ID.substring(0, 8)}...`);
});
