# TraitView - Plataforma de Avaliação Comportamental

## Visão Geral

TraitView é uma plataforma de avaliação comportamental single-tenant projetada para empresas criarem, implantarem e analisarem testes de personalidade. O sistema permite que organizações avaliem funcionários usando avaliações de escala Likert (1-5), fornecendo relatórios e capacidades analíticas abrangentes. Esta é uma aplicação web full-stack construída para uso corporativo, focando em interfaces amigáveis e gerenciamento de dados robusto.

## Arquitetura do Sistema

### Arquitetura Frontend
- **Framework**: React 18 com TypeScript para segurança de tipos e práticas modernas de desenvolvimento
- **Ferramenta de Build**: Vite para desenvolvimento rápido e builds de produção otimizados
- **Estilização**: Tailwind CSS com biblioteca de componentes Shadcn/ui para UI consistente e acessível
- **Gerenciamento de Estado**: Zustand para estado global e React Query (TanStack Query) para gerenciamento de estado do servidor e cache
- **Roteamento**: Wouter para roteamento leve do lado do cliente
- **Formulários**: React Hook Form com validação Zod para manipulação robusta de formulários
- **Gráficos**: Recharts para visualização de dados e relatórios

### Arquitetura Backend
- **Runtime**: Node.js com framework Express.js
- **ORM do Banco de Dados**: Drizzle ORM para operações de banco de dados seguras por tipo
- **Autenticação**: Passport.js com estratégia local para autenticação baseada em sessão
- **Design da API**: Estrutura RESTful com tratamento adequado de erros e validação de requisições
- **Sistema de Build**: ESBuild para empacotamento do lado do servidor e implantação

### Design do Banco de Dados
- **Banco de Dados Primário**: PostgreSQL com esquema abrangente incluindo:
  - Usuários com controle de acesso baseado em funções (admin, editor, visualizador)
  - Gerenciamento de funcionários com rastreamento de departamento e posição
  - Biblioteca de testes com suporte para avaliações oficiais e personalizadas
  - Campanhas de avaliação com suporte multi-teste
  - Rastreamento de respostas com análises detalhadas
  - Armazenamento de sessão para estado de autenticação

### Autenticação e Autorização
- **Provedor de Autenticação**: Passport.js com estratégia local
- **Gerenciamento de Sessão**: Armazenamento de sessão baseado em PostgreSQL com TTL configurável
- **Autorização**: Controle de acesso baseado em funções com permissões hierárquicas
- **Segurança**: Manipulação segura de sessão com cookies HTTP-only e proteção CSRF

### Arquitetura de Fluxo de Dados
- **Comunicação Cliente-Servidor**: Endpoints da API RESTful com payloads JSON
- **Sincronização de Estado**: React Query fornece cache, atualizações em segundo plano e atualizações otimistas
- **Validação de Formulários**: Validação do lado do cliente com esquemas Zod, validação do lado do servidor com esquemas Drizzle
- **Tratamento de Erros**: Tratamento centralizado de erros com notificações amigáveis ao usuário

## Dependências Externas

### Serviços de Banco de Dados
- **PostgreSQL**: Armazenamento de dados primário via Neon Database (PostgreSQL serverless)
- **Pooling de Conexão**: @neondatabase/serverless para conexões de banco de dados otimizadas

### Bibliotecas de Componentes de UI
- **Radix UI**: Conjunto abrangente de primitivas de UI não estilizadas e acessíveis
- **Shadcn/ui**: Biblioteca de componentes pré-construídos construída sobre Radix UI com Tailwind CSS
- **Lucide React**: Biblioteca de ícones para iconografia consistente

### Ferramentas de Desenvolvimento
- **TypeScript**: Verificação estática de tipos em toda a base de código
- **Drizzle Kit**: Migração e gerenciamento de esquema do banco de dados
- **Vite Plugins**: Aprimoramentos de desenvolvimento incluindo sobreposição de erros

### Implantação e Hospedagem
- **Ambiente Local**: Desenvolvimento e implantação em qualquer ambiente com Node.js
- **Servindo Assets Estáticos**: Servindo arquivos estáticos otimizados pelo Vite para builds de produção

## Configuração do Ambiente

1. Copie o arquivo `.env.example` para `.env` e configure as variáveis de ambiente:
   ```
   cp .env.example .env
   ```

2. Atualize as variáveis no arquivo `.env` com seus valores reais:
   - `DATABASE_URL`: URL de conexão com seu banco de dados PostgreSQL
   - `SESSION_SECRET`: Chave secreta para sessões (use uma string aleatória segura)
   - `NODE_ENV`: Ambiente (development ou production)
   - `PORT`: Porta para executar o servidor (padrão 5000)

## Scripts Disponíveis

- `npm run dev`: Inicia o servidor de desenvolvimento
- `npm run build`: Constrói o aplicativo para produção
- `npm run start`: Inicia o servidor em modo de produção
- `npm run check`: Verifica tipos TypeScript
- `npm run db:push`: Aplica migrações do banco de dados

## Deploy

O aplicativo pode ser implantado em qualquer plataforma que suporte Node.js, como:
- Vercel
- Render
- Railway
- Servidor dedicado com Node.js instalado

Certifique-se de configurar as variáveis de ambiente corretamente na plataforma de sua escolha.