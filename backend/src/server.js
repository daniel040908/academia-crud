import 'dotenv/config';
import app from './app.js';
import { prisma } from './config/prisma.js';
const PORT = Number(process.env.PORT || 3001);
app.listen(PORT, () => console.log(`Academia API rodando em http://localhost:${PORT}`));
process.on('SIGINT', async () => { await prisma.$disconnect(); process.exit(0); });
process.on('SIGTERM', async () => { await prisma.$disconnect(); process.exit(0); });
