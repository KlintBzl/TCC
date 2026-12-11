
import 'reflect-metadata';
import 'dotenv/config';

import { DataSource } from 'typeorm';

import { Cliente } from './clientes/cliente.entity';
import { Servico } from './servicos/servico.entity';
import { Agendamento } from './agendamentos/agendamento.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [Cliente, Servico, Agendamento],
  migrations: ['src/migrations/*.ts'],
  synchronize: false,
  ssl: {
    rejectUnauthorized: false,
  },
});
