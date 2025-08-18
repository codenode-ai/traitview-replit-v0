# TraitView - Versão Simplificada - Single-Tenant

## Descrição

TraitView é uma plataforma web single-tenant para criação e aplicação de testes de personalidade padronizados (escala Likert 1-5). Cada empresa terá sua própria instância dedicada da plataforma.

## Tecnologias

- **Frontend**: React 18 + TypeScript, Tailwind CSS + Shadcn/ui, React Query + Zustand, Recharts para gráficos
- **Backend**: Supabase (PostgreSQL + Auth + Storage), Supabase Functions para processamento
- **Integrações**: Resend para emails, Vercel para hosting

## Pré-requisitos

- Node.js (versão 18 ou superior)
- npm (geralmente vem com o Node.js)

## Configuração Inicial

1. **Instale as dependências**:
   ```bash
   npm install
   ```

2. **Configure o Supabase**:
   - Siga as instruções no arquivo `SUPABASE_SETUP.md` para criar um projeto Supabase
   - Obtenha as credenciais do projeto (URL e chave)
   - Copie o arquivo `.env.example` para `.env`:
     ```bash
     cp .env.example .env
     ```
   - Adicione suas credenciais do Supabase no arquivo `.env`

3. **Execute o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```

## Estrutura do Projeto

```
.
├── client/          # Código frontend (React)
├── server/          # Código backend (Express + Supabase)
├── shared/          # Código compartilhado (esquema do banco de dados)
├── .env             # Variáveis de ambiente (não versionado)
├── .env.example     # Exemplo de variáveis de ambiente
├── SUPABASE_SETUP.md # Instruções para configurar o Supabase
└── ...
```

## Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Compila o projeto para produção
- `npm run start` - Inicia o servidor em modo de produção
- `npm run check` - Verifica erros de tipo com TypeScript
- `npm run db:push` - Sincroniza o esquema do banco de dados
- `npm run test:setup` - Testa a configuração do Supabase

## Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request