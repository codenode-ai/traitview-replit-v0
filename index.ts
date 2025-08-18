// Definir ambiente de desenvolvimento se não estiver definido
process.env.NODE_ENV = process.env.NODE_ENV || 'development';

// Carregar variáveis de ambiente do arquivo .env
import dotenv from 'dotenv';
dotenv.config();

// Importar e executar o servidor
import('./server/index.ts');