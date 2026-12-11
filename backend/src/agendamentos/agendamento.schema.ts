
import { z } from 'zod';

const statusAgendamentoSchema = z.enum([
  'agendado',
  'pendente',
  'confirmado',
  'cancelado',
  'concluido',
]);

const camposAgendamentoSchema = z.object({
  cliente: z.object({
    id: z.number().int().positive(
      'O ID do cliente deve ser positivo.',
    ),
  }),

  servico: z.object({
    id: z.number().int().positive(
      'O ID do serviço deve ser positivo.',
    ),
  }),

  data_hora_inicio: z.string().datetime({
    message: 'Informe uma data e hora inicial válida.',
  }),

  data_hora_fim: z.string().datetime({
    message: 'Informe uma data e hora final válida.',
  }),

  status: statusAgendamentoSchema,

  observacoes: z.string().nullable().optional(),
});

export const criarAgendamentoSchema =
  camposAgendamentoSchema
    .extend({
      status: statusAgendamentoSchema.default('pendente'),
    })
    .refine(
      (dados) =>
        new Date(dados.data_hora_fim) >
        new Date(dados.data_hora_inicio),
      {
        message: 'O horário final deve ser posterior ao inicial.',
        path: ['data_hora_fim'],
      },
    );

export const atualizarAgendamentoSchema =
  camposAgendamentoSchema
    .partial()
    .refine(
      (dados) => Object.keys(dados).length > 0,
      {
        message: 'Informe pelo menos um campo para atualizar.',
      },
    )
    .refine(
      (dados) =>
        !dados.data_hora_inicio ||
        !dados.data_hora_fim ||
        new Date(dados.data_hora_fim) >
          new Date(dados.data_hora_inicio),
      {
        message: 'O horário final deve ser posterior ao inicial.',
        path: ['data_hora_fim'],
      },
    );

export type CriarAgendamentoDto = z.infer<
  typeof criarAgendamentoSchema
>;

export type AtualizarAgendamentoDto = z.infer<
  typeof atualizarAgendamentoSchema
>;
