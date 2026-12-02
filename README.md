# Glow Beauty — Sistema de Agendamento para Salão de Beleza

## Sobre o projeto

O Glow Beauty é um sistema web desenvolvido para facilitar a organização e o gerenciamento de um salão de beleza.

O projeto tem como objetivo centralizar as informações dos clientes, serviços e compromissos, tornando o controle dos agendamentos mais simples, organizado e eficiente.

A proposta é reduzir problemas causados pelo uso de cadernos, planilhas, mensagens e outros controles manuais, como compromissos esquecidos, horários duplicados e dificuldade para consultar informações.

## Objetivo geral

Desenvolver um sistema web que permita gerenciar clientes, serviços e compromissos de um salão de beleza, facilitando a organização da agenda e o controle dos horários disponíveis.

## Problemas que o sistema pretende resolver

1. **Desorganização dos agendamentos:** dificuldade para controlar compromissos realizados manualmente, podendo ocorrer esquecimentos e horários duplicados.
2. **Dificuldade no gerenciamento de clientes:** informações espalhadas em diferentes locais, dificultando consultas e atualizações.
3. **Dificuldade no controle de serviços e horários:** falta de organização das informações dos serviços, suas durações e horários disponíveis.

O Glow Beauty pretende trabalhar na solução dos três problemas.

## Funcionalidades previstas

- Cadastro, consulta, alteração e exclusão de clientes.
- Cadastro e gerenciamento de serviços.
- Cadastro de compromissos.
- Listagem de compromissos por dia e semana.
- Consulta dos detalhes dos compromissos.
- Alteração e exclusão de compromissos.
- Verificação da disponibilidade de horários.
- Prevenção de conflitos de agendamento.

## Tecnologias previstas

### Front-end
- HTML
- CSS
- JavaScript
- TypeScript

### Back-end
- Node.js
- NestJS
- TypeScript

### Banco de dados
- PostgreSQL
- Neon
- TypeORM

### Testes e qualidade
- Vitest
- Supertest

### Organização e desenvolvimento
- Git
- GitHub
- GitHub Projects
- GitHub Issues
- Pull Requests

### Hospedagem prevista
- Render

## Equipe de desenvolvimento

| Integrante | Função |
|---|---|
| Klint | Líder de Projeto (Product Owner) |
| Rafaela C | Analista de Requisitos e Documentação |
| Nicoly | Desenvolvedora Front-end |
| Mayara | Desenvolvedora Back-end e Banco de Dados |
| Gustavo | Engenheiro de Qualidade e DevOps |

## Organização do projeto

A estrutura prevista para organização dos arquivos é:

```text
glow-beauty/
│
├── docs/
│   ├── equipe.md
│   ├── problemas.md
│   ├── pre-projeto.md
│   ├── requisitos.md
│   ├── regras-negocio.md
│   ├── casos-de-uso.md
│   └── planejamento-aula-hoje.md
│
├── frontend/
│   ├── index.html
│   ├── css/
│   ├── js/
│   └── assets/
│
├── backend/
│
├── .gitignore
└── README.md
```

Observação: a estrutura poderá ser ajustada conforme o desenvolvimento do projeto.

## Planejamento das atividades — 02/12/2026

### Integrante 1 — Líder de Projeto

- Conferir as tarefas das aulas anteriores.
- Organizar Issues, Milestones e GitHub Projects.
- Acompanhar o desenvolvimento da equipe.
- Verificar branches e Pull Requests.
- Organizar as pendências para a próxima aula.

### Integrante 2 — Analista de Requisitos e Documentação

- Revisar o pré-projeto.
- Finalizar os requisitos funcionais e não funcionais.
- Documentar as regras de negócio.
- Criar ou revisar os casos de uso.
- Organizar os documentos na pasta docs/.
- Conferir a coerência entre documentação e funcionalidades.

### Integrante 3 — Desenvolvedora Front-end

- Criar a estrutura inicial do front-end.
- Organizar HTML, CSS e JavaScript.
- Criar a primeira página.
- Desenvolver o cabeçalho e a navegação.
- Iniciar a tela da agenda e o formulário de cadastro.
- Verificar a responsividade.

### Integrante 4 — Desenvolvedora Back-end e Banco de Dados

- Criar o projeto com NestJS e TypeScript.
- Organizar módulos, controllers e services.
- Configurar TypeORM e PostgreSQL.
- Preparar o arquivo .env e conferir o .gitignore.
- Criar a primeira entidade.
- Iniciar o cadastro de compromissos.
- Criar a rota /health.

### Integrante 5 — Engenheiro de Qualidade e DevOps

- Estudar Vitest e Supertest.
- Preparar a estrutura de testes automatizados.
- Planejar os testes de cadastro, consulta, edição e exclusão.
- Planejar testes de conflitos de horários.
- Preparar um banco de dados para testes.
- Pesquisar a publicação do back-end no Render.
- Acompanhar os testes da rota /health.

## Estado atual do projeto

O projeto está na etapa de organização da documentação e início da estrutura de desenvolvimento.

As próximas entregas incluem:

- Documentação revisada e organizada.
- Primeira página do front-end.
- Estrutura inicial do back-end.
- Preparação da conexão com o banco de dados.
- Primeiros cenários de testes automatizados.

Importante: as atividades planejadas não significam que todas já foram concluídas. O andamento será atualizado conforme cada integrante realizar suas tarefas.

## Objetivo final

Entregar um sistema web funcional, organizado e fácil de utilizar, que ajude o salão de beleza a gerenciar clientes, serviços e compromissos, melhorando o controle da agenda e evitando conflitos de horários.
