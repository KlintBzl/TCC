
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AgendamentosService } from './agendamentos.service';
import { AgendamentosController } from './agendamentos.controller';

import { Agendamento } from './agendamento.entity';
import { Cliente } from '../clientes/cliente.entity';
import { Servico } from '../servicos/servico.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Agendamento, Cliente, Servico]),
  ],
  providers: [AgendamentosService],
  controllers: [AgendamentosController],
})
export class AgendamentosModule {}
