# Regras de Negócio – Glow Beauty

## 1. Objetivo

Definir as regras que deverão ser respeitadas pelo sistema Glow Beauty durante o gerenciamento de clientes, serviços e agendamentos.

## 2. Regras de Negócio

**RN01 – Cadastro de clientes:** Todo cliente deverá possuir um nome para ser cadastrado no sistema.

**RN02 – Cadastro de serviços:** Todo serviço deverá possuir nome, preço e duração definidos.

**RN03 – Agendamentos:** Todo agendamento deverá estar associado a um cliente e a um serviço cadastrado.

**RN04 – Data e horário:** Todo agendamento deverá possuir uma data e um horário definidos.

**RN05 – Conflito de horários:** O sistema não deverá permitir agendamentos que ocupem o mesmo horário de um atendimento já confirmado para o mesmo profissional.

**RN06 – Disponibilidade:** Os agendamentos deverão respeitar os horários disponíveis para atendimento.

**RN07 – Cancelamento:** Um agendamento cancelado não deverá continuar ocupando um horário na agenda.

**RN08 – Edição:** O sistema deverá verificar a disponibilidade antes de salvar alterações em um agendamento.

**RN09 – Status:** Todo agendamento deverá possuir um status, podendo ser marcado, concluído ou cancelado.

**RN10 – Exclusão e organização:** O sistema deverá permitir o gerenciamento dos cadastros de clientes e serviços, respeitando os vínculos existentes com os agendamentos.

## 3. Considerações Finais

As regras de negócio têm como finalidade manter a organização dos atendimentos, evitar conflitos de horários e garantir que as informações sejam registradas corretamente.

Essas regras poderão ser ajustadas conforme as necessidades identificadas durante o desenvolvimento.
