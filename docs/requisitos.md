# GLOW BEAUTY — REQUISITOS DO SISTEMA

## 1. Introdução

O Glow Beauty é um sistema web desenvolvido para facilitar a organização de um salão de beleza, permitindo o gerenciamento de clientes e compromissos.

O sistema busca substituir controles manuais feitos por cadernos, mensagens e planilhas, oferecendo uma maneira mais organizada de cadastrar, consultar, alterar e excluir informações.

Este documento apresenta os requisitos funcionais e não funcionais, além das validações necessárias para o funcionamento correto do sistema.

## 2. Entidades principais

As duas entidades principais consideradas neste documento são:

**1. Cliente:** representa as pessoas cadastradas no sistema que possuem ou solicitam compromissos no salão.

**2. Compromisso:** representa um agendamento realizado no salão, contendo informações como título, descrição, data e horário de início e término, além da identificação do cliente relacionado.

## 3. Requisitos Funcionais (RF)

### Cadastro e gerenciamento de clientes

**RF01 — Cadastrar cliente:** O sistema deve permitir cadastrar clientes, armazenando informações como nome, telefone e e-mail.

**RF02 — Listar clientes:** O sistema deve permitir visualizar os clientes cadastrados.

**RF03 — Consultar cliente:** O sistema deve permitir consultar um cliente específico por meio de seu identificador ou nome.

**RF04 — Alterar cliente:** O sistema deve permitir editar as informações de um cliente cadastrado.

**RF05 — Excluir cliente:** O sistema deve permitir excluir um cliente, verificando se existem compromissos vinculados antes da exclusão.

### Cadastro e gerenciamento de compromissos

**RF06 — Cadastrar compromisso:** O sistema deve permitir cadastrar compromissos, informando título, descrição, data e horário de início e término, além do cliente relacionado.

**RF07 — Listar compromissos por dia:** O sistema deve permitir visualizar os compromissos agendados em uma data específica.

**RF08 — Listar compromissos por semana:** O sistema deve permitir visualizar os compromissos organizados por semana.

**RF09 — Consultar compromisso:** O sistema deve permitir consultar os detalhes de um compromisso específico.

**RF10 — Alterar compromisso:** O sistema deve permitir alterar as informações de um compromisso cadastrado, incluindo data e horário, desde que as validações sejam atendidas.

**RF11 — Excluir compromisso:** O sistema deve permitir excluir um compromisso cadastrado.

**RF12 — Impedir conflitos de horário:** O sistema deve verificar a disponibilidade do horário antes de cadastrar ou alterar um compromisso, impedindo agendamentos que coincidam com outros compromissos do mesmo profissional.

**RF13 — Associar compromisso a cliente:** O sistema deve permitir relacionar cada compromisso a um cliente previamente cadastrado.

## 4. Requisitos Não Funcionais (RNF)

**RNF01 — Responsividade:** O sistema deve funcionar adequadamente em computadores, tablets e celulares.

**RNF02 — Usabilidade:** O sistema deve apresentar uma interface simples, intuitiva e fácil de utilizar.

**RNF03 — Banco de dados:** O sistema deve utilizar banco de dados PostgreSQL para armazenar as informações.

**RNF04 — Segurança:** O sistema deve proteger as informações armazenadas e impedir acessos não autorizados às funcionalidades restritas.

**RNF05 — Validação:** O sistema deve validar os dados informados antes de realizar cadastros e alterações.

**RNF06 — Desempenho:** O sistema deve apresentar tempo de resposta adequado nas operações comuns de cadastro, consulta, alteração e exclusão.

**RNF07 — Organização:** O código deve ser organizado para facilitar manutenção, correções e futuras melhorias.

## 5. Validações necessárias

### Validações de clientes

- O nome do cliente deve ser obrigatório.
- O telefone deve possuir formato válido.
- O e-mail, quando informado, deve possuir formato válido.
- O sistema deve verificar se o cliente existe antes de permitir alterações ou exclusões.
- O sistema deve verificar se existem compromissos vinculados antes de excluir um cliente.

### Validações de compromissos

- O título do compromisso deve ser obrigatório.
- A data deve ser informada.
- O horário de início e o horário de término devem ser válidos.
- O horário de término deve ser posterior ao horário de início.
- O cliente relacionado deve estar cadastrado.
- O sistema não deve permitir compromissos com datas e horários inválidos.
- O sistema deve verificar a disponibilidade antes de cadastrar ou alterar um compromisso.
- O sistema deve impedir conflitos de horário para o mesmo profissional.
- O sistema deve informar ao usuário quando houver conflito ou dados inválidos.

## 6. Regras para impedir conflitos de horário

Antes de salvar um compromisso, o sistema deverá verificar se o profissional responsável já possui outro compromisso no período solicitado.

Caso exista sobreposição de horários, o cadastro ou alteração deverá ser impedido e o usuário deverá receber uma mensagem informando que aquele horário não está disponível.

A verificação também deverá acontecer quando um compromisso for alterado.

O compromisso que está sendo editado não deverá ser considerado um conflito com ele mesmo.

**Observação:** A equipe deverá confirmar com o desenvolvimento back-end como será identificada a disponibilidade de cada profissional e se essa informação fará parte da primeira versão do sistema.

## 7. Operações CRUD

CRUD representa as quatro operações básicas de gerenciamento de dados: Create (criar), Read (consultar), Update (atualizar) e Delete (excluir).

### CRUD de clientes

- **Create:** cadastrar um novo cliente.
- **Read:** listar e consultar clientes cadastrados.
- **Update:** alterar os dados de um cliente.
- **Delete:** excluir um cliente, respeitando os vínculos existentes.

### CRUD de compromissos

- **Create:** cadastrar um novo compromisso.
- **Read:** listar compromissos por dia e semana e consultar seus detalhes.
- **Update:** alterar informações, data e horário de um compromisso.
- **Delete:** excluir um compromisso cadastrado.

## 8. Relação entre os requisitos e o escopo do projeto

Os requisitos apresentados estão relacionados ao objetivo principal do Glow Beauty: organizar os clientes e os compromissos do salão.

As funcionalidades previstas contemplam:

- Organização dos dados dos clientes.
- Cadastro e gerenciamento de compromissos.
- Consulta de compromissos por dia e semana.
- Alteração e exclusão de compromissos.
- Verificação de disponibilidade e prevenção de conflitos de horário.

Essas funcionalidades devem ser desenvolvidas de acordo com o escopo aprovado pela equipe, respeitando as decisões sobre o funcionamento da agenda e a identificação dos profissionais responsáveis.

## 9. Considerações finais

Os requisitos definidos neste documento servem como referência para o desenvolvimento do Glow Beauty.

A equipe deverá utilizar esta documentação para orientar a criação do front-end, do back-end e do banco de dados, garantindo que as funcionalidades implementadas correspondam ao que foi planejado e aprovado.
