# Backend — NestJS + TypeORM + PostgreSQL (Neon)

Projeto inicial do back-end do sistema **Glow Beauty — Sistema de Agendamento para Salão de Beleza**. Foi preparado para ser aberto e executado pelo VS Code.

## Requisitos

- Node.js 22 LTS (recomendado) ou Node.js 20.19+
- VS Code
- Conta no Neon com um projeto/banco PostgreSQL criado

## 1. Abrir no VS Code

Extraia a pasta `backend` e abra essa pasta no VS Code: **Arquivo > Abrir Pasta**.

## 2. Conferir Node e npm

No terminal integrado do VS Code (**Terminal > Novo Terminal**), execute:

```bash
node -v
npm -v
```

Se `node` não for reconhecido, instale o Node.js pelo site oficial https://nodejs.org/ e feche e abra o VS Code novamente.

## 3. Instalar dependências

Dentro da pasta `backend`, execute:

```bash
npm install
```

Aguarde terminar. Não execute o comando em uma pasta acima ou fora de `backend`.

### Pacotes utilizados

- `@nestjs/config`: gerenciamento das variáveis de ambiente.
- `@nestjs/typeorm`: integração do TypeORM com NestJS.
- `typeorm`: mapeamento e gerenciamento das entidades e operações no banco de dados.
- `pg`: driver de conexão com PostgreSQL.

## 4. Configurar o banco no Neon

1. Crie um projeto PostgreSQL no https://neon.tech/.
2. No painel do Neon, copie a connection string (URL de conexão).
3. Na pasta `docs`, localize o arquivo `.env.example`.
4. Copie esse arquivo para a raiz de `backend` e renomeie a cópia para `.env`.
5. Abra o `.env` e substitua o valor de `DATABASE_URL` pela URL real copiada do Neon.

Exemplo de formato (não utilize estes dados fictícios):

```env
NODE_ENV=development
DATABASE_URL=postgresql://usuario:senha@host:5432/nome_do_banco?sslmode=require
```

**Importante:** Não compartilhe o arquivo `.env` nem publique a senha do banco. Ele está incluído no `.gitignore`.

O arquivo `.env.example` contém apenas valores fictícios e serve como modelo para configurar o ambiente.

## 5. Iniciar o servidor

```bash
npm run start:dev
```

Quando iniciar, a API ficará disponível em:

http://localhost:3000

## 6. Testar a rota de saúde

Abra no navegador:

http://localhost:3000/health

A resposta deverá ser semelhante a:

```json
{
  "api": "online",
  "database": "connected",
  "timestamp": "2026-01-01T12:00:00.000Z"
}
```

Se o banco ainda não estiver configurado, a aplicação pode não conseguir iniciar a conexão. Configure o `.env` com a URL correta do Neon antes de testar.

## 7. Separação dos ambientes

O projeto utilizará ambientes separados para garantir segurança e organização.

- **Desenvolvimento:** banco PostgreSQL utilizado durante o desenvolvimento e implementação das funcionalidades.
- **Testes:** banco independente para execução de testes automatizados.
- **Produção:** banco definitivo utilizado pela aplicação quando estiver publicada.

Cada ambiente deverá possuir sua própria configuração de conexão (`DATABASE_URL`).

As credenciais deverão ser armazenadas em variáveis de ambiente, sem serem publicadas no GitHub.

A definição e a configuração dos ambientes serão alinhadas com os responsáveis por Qualidade e DevOps.

**Importante:** O banco de produção nunca deverá ser utilizado para executar testes.

## 8. Segurança e configuração do TypeORM

- As credenciais do banco devem permanecer no arquivo `.env`.
- O arquivo `.env` não deve ser enviado ao GitHub.
- O arquivo `.env.example` serve como modelo de configuração e não deve conter senhas reais.
- O TypeORM utiliza `synchronize: false` para evitar alterações automáticas nas tabelas.
- As alterações na estrutura do banco serão controladas por migrations.
- As configurações de conexão devem ser mantidas separadas para cada ambiente.

## 9. Estrutura inicial do projeto

```text
backend/
├── docs/
│   └── .env.example
├── src/
│   ├── health/
│   │   ├── health.controller.ts
│   │   └── health.module.ts
│   ├── app.module.ts
│   └── main.ts
├── .env
├── .gitignore
├── nest-cli.json
├── package.json
├── tsconfig.build.json
└── tsconfig.json
```

## 10. Observação sobre entidades e tabelas

O projeto está com o TypeORM configurado para conexão com PostgreSQL, mas ainda não contém todas as entidades de negócio.

As entidades e os relacionamentos dependem das funcionalidades e regras do sistema.

Também deixamos `synchronize: false` para evitar que o TypeORM altere o banco automaticamente.

Depois de definir as tabelas, criaremos migrations para controlar as alterações com segurança.
