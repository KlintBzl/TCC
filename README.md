
# Glow Beauty — Sistema de Agendamento para Salão de Beleza

## 1. Sobre o projeto

O Glow Beauty é um sistema web desenvolvido para auxiliar na organização e no gerenciamento de um salão de beleza.

O sistema tem como objetivo centralizar informações de clientes, serviços e compromissos, facilitando o controle da agenda e reduzindo problemas causados por agendamentos manuais.

## 2. Objetivo

Desenvolver uma aplicação web que permita organizar os compromissos do salão, gerenciar clientes e serviços e facilitar o acesso às informações da agenda.

## 3. Problemas que o projeto busca resolver

- Desorganização dos horários e compromissos.
- Dificuldade para armazenar e consultar informações dos clientes.
- Dificuldade para organizar os serviços oferecidos pelo salão.

## 4. Funcionalidades do sistema

O projeto prevê as seguintes funcionalidades:

- Tela inicial.
- Tela de agenda.
- Tela de clientes.
- Tela de serviços.
- Cadastro e consulta de clientes.
- Cadastro e consulta de serviços.
- Cadastro, consulta, edição e exclusão de compromissos.
- Organização dos compromissos por data.
- Validação de informações e horários.
- Prevenção de conflitos de agendamento, conforme as regras de negócio implementadas.

A disponibilidade de cada funcionalidade deve ser conferida na versão atual do sistema.

## 5. Tecnologias utilizadas

- HTML
- CSS
- JavaScript
- Node.js
- NestJS
- TypeORM
- PostgreSQL
- Neon
- Git e GitHub
- Postman ou Insomnia
- Vitest e Supertest, conforme a configuração dos testes do projeto

## 6. Organização da equipe

| Integrante | Função | Responsabilidade |
|---|---|---|
| Integrante 1 | Líder de Projeto | Organização, acompanhamento e integração |
| Integrante 2 | Analista de Requisitos e Documentação | Requisitos e documentação técnica |
| Integrante 3 | Desenvolvedor Front-end | Telas e integração com a API |
| Integrante 4 | Desenvolvedor Back-end e Banco de Dados | API, banco de dados e regras de negócio |
| Integrante 5 | Engenheiro de Qualidade e DevOps | Testes e ambientes de publicação |

## 7. Estrutura da documentação

Os documentos técnicos estão organizados na pasta `docs/`.

Estrutura sugerida:

```text
docs/
├── equipe.md
├── problemas.md
├── pre-projeto.md
├── requisitos.md
├── regras-negocio.md
├── casos-de-uso.md
├── api.md
├── der.md
├── relatorio-pesquisa.md
└── testes-manuais.md
```

Cada arquivo deve apresentar informações compatíveis com a implementação atual do sistema.

## 8. Instalação e execução

### Pré-requisitos

- Node.js instalado.
- npm instalado.
- Acesso ao repositório do projeto.
- Banco de dados PostgreSQL configurado, quando necessário.

### Clonar o repositório

```bash
git clone [URL_DO_REPOSITORIO]
cd [NOME_DA_PASTA]
```

### Executar o back-end

Entre na pasta do back-end:

```bash
cd backend
npm install
```

Configure as variáveis de ambiente conforme o arquivo `.env.example` e as instruções fornecidas pela equipe.

Para iniciar o servidor em desenvolvimento, utilize o comando definido no `package.json` do back-end. Caso esteja configurado com NestJS, pode ser:

```bash
npm run start:dev
```

### Executar o front-end

Entre na pasta do front-end e siga as instruções de execução definidas na estrutura do projeto.

Se o front-end utilizar apenas HTML, CSS e JavaScript, poderá ser executado por um servidor local ou pela ferramenta configurada pela equipe.

Os comandos definitivos devem ser conferidos nos arquivos do projeto.

## 9. Variáveis de ambiente

As variáveis necessárias devem ser documentadas no arquivo `.env.example`, sem valores secretos.

Exemplo ilustrativo:

```env
DATABASE_URL=
PORT=
```

Os nomes definitivos devem corresponder à configuração utilizada no back-end.

Nunca publique senhas, tokens ou credenciais reais no GitHub.

## 10. Links públicos

- Repositório GitHub: https://github.com/KlintBzl/TCC.git
- Front-end publicado: https://klintbzl.github.io/TCC/
- API publicada: [INSERIR LINK QUANDO DISPONÍVEL]
- Verificação da API: [INSERIR LINK DA ROTA DE SAÚDE, QUANDO DISPONÍVEL]

## 11. Documentação da API

A documentação dos endpoints está no arquivo `docs/api.md`.

Nele devem estar registrados:

- Endpoints implementados.
- Métodos HTTP.
- Parâmetros necessários.
- Dados enviados nas requisições.
- Respostas retornadas pela API.
- Códigos HTTP possíveis.

A documentação deve corresponder às rotas realmente implementadas no back-end.

## 12. Banco de dados

O projeto utiliza PostgreSQL, com configuração de conexão por meio do TypeORM e hospedagem planejada ou configurada no Neon.

O Diagrama Entidade-Relacionamento está documentado em `docs/der.md` e deve representar as entidades, os atributos e os relacionamentos existentes no banco.

## 13. Testes

Os testes devem verificar:

- Cadastro de registros.
- Consulta de registros.
- Edição de registros.
- Exclusão de registros.
- Validação de dados.
- Regras de negócio.
- Prevenção de conflitos de horários.
- Comunicação entre front-end e back-end.

Os resultados devem ser registrados em `docs/testes-manuais.md`.

## 14. Situação do projeto

O projeto encontra-se em desenvolvimento e integração.

Nas atividades anteriores, foram relatadas a criação das telas principais do front-end e a configuração inicial do NestJS, do TypeORM e da conexão com PostgreSQL.

Ainda é necessário validar a implementação das rotas de compromissos, a integração entre as telas e a API, os CRUDs e os testes automatizados.

Esta seção deve ser atualizada conforme as funcionalidades forem concluídas e verificadas pela equipe.

## 15. Considerações finais

O Glow Beauty busca oferecer uma solução para melhorar a organização dos serviços, clientes e compromissos de um salão de beleza.

O desenvolvimento é realizado em equipe, com divisão de responsabilidades entre planejamento, documentação, front-end, back-end e qualidade.
