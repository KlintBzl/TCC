# Casos de Uso – Glow Beauty

## 1. Objetivo

Descrever as principais interações entre os usuários e o sistema Glow Beauty, apresentando as ações que poderão ser realizadas.

## 2. Atores do Sistema

- **Administrador:** responsável por gerenciar clientes, serviços e agendamentos.
- **Profissional:** responsável por consultar e acompanhar os próprios atendimentos.

## 3. Casos de Uso

### UC01 – Cadastrar Cliente

**Ator:** Administrador.

**Descrição:** Permite registrar um novo cliente no sistema.

**Fluxo principal:**
1. O administrador acessa a área de clientes.
2. Seleciona a opção de cadastrar cliente.
3. Informa os dados solicitados.
4. O sistema valida as informações.
5. O sistema salva o cadastro.

**Resultado esperado:** Cliente cadastrado com sucesso.

### UC02 – Cadastrar Serviço

**Ator:** Administrador.

**Descrição:** Permite registrar os serviços oferecidos pelo salão.

**Fluxo principal:**
1. O administrador acessa a área de serviços.
2. Seleciona a opção de cadastrar serviço.
3. Informa nome, preço e duração.
4. O sistema valida os dados.
5. O sistema salva o serviço.

**Resultado esperado:** Serviço cadastrado com sucesso.

### UC03 – Criar Agendamento

**Ator:** Administrador.

**Descrição:** Permite marcar um atendimento para um cliente.

**Fluxo principal:**
1. O administrador acessa a agenda.
2. Seleciona a opção de novo agendamento.
3. Escolhe o cliente.
4. Escolhe o serviço.
5. Informa a data e o horário.
6. O sistema verifica a disponibilidade.
7. O sistema registra o agendamento.

**Resultado esperado:** Agendamento registrado com sucesso.

**Fluxo alternativo:** Se o horário estiver ocupado, o sistema informa o conflito e solicita outro horário.

### UC04 – Consultar Agendamentos

**Ator:** Administrador ou profissional.

**Descrição:** Permite visualizar os atendimentos registrados.

**Fluxo principal:**
1. O usuário acessa a agenda.
2. Seleciona a data desejada.
3. O sistema apresenta os agendamentos correspondentes.

**Resultado esperado:** Agendamentos exibidos corretamente.

### UC05 – Editar Agendamento

**Ator:** Administrador.

**Descrição:** Permite alterar informações de um agendamento.

**Fluxo principal:**
1. O administrador localiza o agendamento.
2. Seleciona a opção de editar.
3. Altera as informações necessárias.
4. O sistema verifica a disponibilidade do novo horário.
5. O sistema salva as alterações.

**Resultado esperado:** Agendamento atualizado.

### UC06 – Cancelar Agendamento

**Ator:** Administrador.

**Descrição:** Permite cancelar um atendimento marcado.

**Fluxo principal:**
1. O administrador localiza o agendamento.
2. Seleciona a opção de cancelar.
3. Confirma o cancelamento.
4. O sistema atualiza o status do agendamento.

**Resultado esperado:** Agendamento com status cancelado.

### UC07 – Atualizar Status do Atendimento

**Ator:** Administrador ou profissional.

**Descrição:** Permite atualizar a situação de um atendimento.

**Fluxo principal:**
1. O usuário acessa o agendamento.
2. Seleciona a opção de alterar status.
3. Escolhe o novo status.
4. O sistema salva a alteração.

**Resultado esperado:** Status atualizado para a situação selecionada.

## 4. Considerações Finais

Os casos de uso representam as principais funcionalidades previstas para o Glow Beauty. Eles servirão como referência para o desenvolvimento e para a realização dos testes do sistema.
