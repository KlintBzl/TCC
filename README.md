# Glow Beauty — Sistema de Agendamento para Salão de Beleza

## 1. Sobre o projeto

O Glow Beauty é um sistema de agendamento desenvolvido para auxiliar na organização dos compromissos de um salão de beleza.

O projeto tem como objetivo facilitar o cadastro, a consulta, a edição e a exclusão de compromissos, além de organizar os horários e evitar conflitos na agenda.

A proposta é substituir controles manuais, como anotações em cadernos e conversas por aplicativos de mensagens, por um sistema centralizado e mais organizado.

## 2. Objetivo

Desenvolver uma aplicação web que permita gerenciar compromissos e informações relacionadas às atividades do salão, oferecendo mais praticidade para a organização da agenda.

## 3. Funcionalidades previstas

- Cadastrar compromissos.
- Consultar compromissos por identificador.
- Listar compromissos por dia e por semana.
- Editar compromissos cadastrados.
- Excluir compromissos.
- Gerenciar os registros da segunda entidade do sistema.
- Validar datas e horários.
- Impedir sobreposição de horários, conforme as regras de negócio definidas.
- Exibir mensagens de sucesso e de erro nas operações.

## 4. Tecnologias utilizadas

As tecnologias previstas para o desenvolvimento incluem:

- HTML
- CSS
- JavaScript
- Node.js
- NestJS
- TypeORM
- PostgreSQL
- Git e GitHub
- Vitest e Supertest
- Postman ou Insomnia para testes das rotas

A lista deve ser ajustada conforme as tecnologias efetivamente utilizadas no projeto.

## 5. Organização da equipe

| Integrante | Função | Responsabilidade principal |
|---|---|---|
| Integrante 1 | Líder de Projeto | Organização e acompanhamento da integração |
| Integrante 2 | Analista de Requisitos e Documentação | Documentação da API e atualização dos documentos técnicos |
| Integrante 3 | Desenvolvedor Front-end | Desenvolvimento das telas e integração com a API |
| Integrante 4 | Desenvolvedor Back-end e Banco de Dados | CRUDs, consultas e regras de negócio |
| Integrante 5 | Engenheiro de Qualidade e DevOps | Testes automatizados e verificação dos ambientes |

## 6. Planejamento da Aula 4

### Integrante 1 — Líder de Projeto

- Acompanhar o andamento das funcionalidades.
- Organizar as prioridades das tarefas.
- Conferir se o desenvolvimento segue os requisitos.
- Acompanhar a comunicação entre front-end e back-end.
- Verificar a atualização das Issues.
- Acompanhar os Pull Requests.
- Garantir que as alterações sejam revisadas antes de entrarem na branch main.
- Identificar dificuldades e organizar as tarefas pendentes para a próxima aula.

**Entrega esperada:** desenvolvimento acompanhado, tarefas organizadas e integração encaminhada.

### Integrante 2 — Analista de Requisitos e Documentação

- Consultar o desenvolvedor back-end sobre as rotas já implementadas.
- Documentar os endpoints disponíveis.
- Registrar os métodos HTTP utilizados.
- Descrever a finalidade de cada endpoint.
- Documentar parâmetros e dados necessários.
- Criar exemplos de requisições e respostas.
- Registrar os possíveis códigos HTTP.
- Atualizar o arquivo `docs/api.md`.
- Conferir se o DER representa as entidades e os relacionamentos implementados.
- Atualizar os casos de uso, se necessário.

**Entrega esperada:** documentação da API atualizada, com rotas, métodos, exemplos e respostas documentadas.

### Integrante 3 — Desenvolvedor Front-end

- Desenvolver a tela principal da agenda com base nos wireframes.
- Implementar a exibição dos compromissos.
- Criar o formulário de cadastro.
- Conectar o formulário à API utilizando JavaScript e `fetch`.
- Exibir os dados recebidos do back-end.
- Criar ações para acessar e editar compromissos.
- Iniciar a funcionalidade de exclusão.
- Implementar mensagens de sucesso e erro.
- Criar a estrutura visual da segunda entidade.
- Verificar a adaptação das telas para computadores e celulares.

**Entrega esperada:** tela da agenda funcionando, formulário conectado à API e primeiros dados exibidos corretamente.

### Integrante 4 — Desenvolvedor Back-end e Banco de Dados

- Completar as operações restantes do CRUD da agenda.
- Implementar a consulta de compromissos por ID.
- Implementar a atualização e a exclusão de compromissos.
- Implementar o CRUD da segunda entidade.
- Criar listagens por dia e por semana.
- Validar datas e horários.
- Impedir conflitos de horários conforme a regra definida.
- Impedir que a data e o horário finais sejam anteriores aos iniciais.
- Retornar os códigos HTTP adequados.
- Testar as rotas com Postman ou Insomnia.
- Verificar a persistência dos dados no PostgreSQL.

**Entrega esperada:** CRUDs das entidades, consultas da agenda e regras de negócio implementadas no back-end.

### Integrante 5 — Engenheiro de Qualidade e DevOps

- Implementar testes automatizados para o CRUD da agenda.
- Testar cadastro, consulta, edição e exclusão.
- Implementar testes para o CRUD da segunda entidade.
- Testar a prevenção de conflitos de horários.
- Testar datas inválidas e registros inexistentes.
- Verificar os códigos HTTP retornados.
- Executar os testes com `npm run test:e2e`.
- Conferir se os testes utilizam o banco de dados de teste.
- Registrar resultados e erros em `docs/testes-manuais.md`.
- Comunicar os problemas encontrados ao back-end.

**Entrega esperada:** testes automatizados das funcionalidades implementadas, erros identificados e resultados registrados.

## 7. Documentação do projeto

A documentação técnica deve ser organizada no diretório `docs/`.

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
└── testes-manuais.md
```

O arquivo `README.md` apresenta uma visão geral do projeto. Os documentos dentro de `docs/` detalham os requisitos, as regras de negócio, os casos de uso, a API, o banco de dados e os testes.

## 8. Instalação e execução

As instruções de instalação e execução devem ser preenchidas conforme a estrutura real do repositório e os comandos definidos pelo desenvolvedor back-end.

Antes de executar o projeto, é necessário confirmar:

- Como instalar as dependências.
- Como configurar o arquivo `.env`.
- Quais variáveis de ambiente são necessárias.
- Como iniciar o back-end.
- Como iniciar o front-end.
- Como conectar o banco de dados.

Não devem ser publicados valores secretos, senhas ou credenciais no GitHub.

## 9. Links do projeto

- Repositório GitHub: https://github.com/KlintBzl/TCC.git
- Sistema publicado: [Adicionar link, quando disponível]
- Documentação da API: [Adicionar link ou caminho do arquivo]

## 10. Resultado esperado da Aula 4

Ao final da aula, a equipe deverá ter avançado nos seguintes pontos:

- **Liderança:** organização e acompanhamento do desenvolvimento.
- **Documentação:** endpoints da API documentados e documentos técnicos revisados.
- **Front-end:** agenda e formulários conectados ao back-end.
- **Back-end:** CRUDs das duas entidades, consultas e regras de negócio implementados.
- **Qualidade e DevOps:** testes automatizados executados e problemas registrados.

As funcionalidades e documentações devem ser atualizadas conforme o que realmente estiver implementado e validado pela equipe.
