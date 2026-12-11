
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Agendamento } from './agendamento.entity';
import { Cliente } from '../clientes/cliente.entity';
import { Servico } from '../servicos/servico.entity';

import type {
  CriarAgendamentoDto,
  AtualizarAgendamentoDto,
} from './agendamento.schema';

@Injectable()
export class AgendamentosService {
  constructor(
    @InjectRepository(Agendamento)
    private readonly agendamentosRepository: Repository<Agendamento>,

    @InjectRepository(Cliente)
    private readonly clientesRepository: Repository<Cliente>,

    @InjectRepository(Servico)
    private readonly servicosRepository: Repository<Servico>,
  ) {}

  // Valida datas, horários e conflitos de agendamento
  private async validarHorario(
    dataInicio: Date | string | undefined,
    dataFim: Date | string | undefined,
    ignorarId?: number,
  ): Promise<void> {
    if (!dataInicio || !dataFim) {
      throw new BadRequestException(
        'Informe a data e hora de início e de término.',
      );
    }

    const inicio = new Date(
      dataInicio instanceof Date
        ? dataInicio.getTime()
        : dataInicio,
    );

    const fim = new Date(
      dataFim instanceof Date
        ? dataFim.getTime()
        : dataFim,
    );

    if (
      Number.isNaN(inicio.getTime()) ||
      Number.isNaN(fim.getTime())
    ) {
      throw new BadRequestException(
        'Informe datas e horários válidos.',
      );
    }

    if (fim <= inicio) {
      throw new BadRequestException(
        'A data e hora final deve ser posterior à inicial.',
      );
    }

    const consulta = this.agendamentosRepository
      .createQueryBuilder('agendamento')
      .where('agendamento.data_hora_inicio < :fim', {
        fim,
      })
      .andWhere('agendamento.data_hora_fim > :inicio', {
        inicio,
      })
      .andWhere('agendamento.status != :cancelado', {
        cancelado: 'cancelado',
      });

    if (ignorarId !== undefined) {
      consulta.andWhere('agendamento.id != :ignorarId', {
        ignorarId,
      });
    }

    const conflito = await consulta.getOne();

    if (conflito) {
      throw new ConflictException(
        'Já existe um agendamento nesse horário.',
      );
    }
  }

  // Criar agendamento
  async criar(
    dados: CriarAgendamentoDto,
  ): Promise<Agendamento> {
    const cliente = await this.clientesRepository.findOneBy({
      id: dados.cliente.id,
    });

    if (!cliente) {
      throw new NotFoundException(
        'Cliente não encontrado.',
      );
    }

    const servico = await this.servicosRepository.findOneBy({
      id: dados.servico.id,
    });

    if (!servico) {
      throw new NotFoundException(
        'Serviço não encontrado.',
      );
    }

    const inicio = new Date(dados.data_hora_inicio);
    const fim = new Date(dados.data_hora_fim);

    await this.validarHorario(inicio, fim);

    const agendamento = this.agendamentosRepository.create({
      cliente,
      servico,
      data_hora_inicio: inicio,
      data_hora_fim: fim,
      status: dados.status,
      observacoes: dados.observacoes ?? null,
    });

    return this.agendamentosRepository.save(agendamento);
  }

  // Listar todos os agendamentos
  async listar(): Promise<Agendamento[]> {
    return this.agendamentosRepository.find({
      relations: ['cliente', 'servico'],
      order: {
        data_hora_inicio: 'ASC',
      },
    });
  }

  // Buscar agendamento por ID
  async buscarPorId(id: number): Promise<Agendamento> {
    const agendamento = await this.agendamentosRepository.findOne({
      where: { id },
      relations: ['cliente', 'servico'],
    });

    if (!agendamento) {
      throw new NotFoundException(
        'Agendamento não encontrado.',
      );
    }

    return agendamento;
  }

  // Atualizar agendamento
  async atualizar(
    id: number,
    dados: AtualizarAgendamentoDto,
  ): Promise<Agendamento> {
    const agendamento = await this.buscarPorId(id);

    if (dados.cliente) {
      const cliente = await this.clientesRepository.findOneBy({
        id: dados.cliente.id,
      });

      if (!cliente) {
        throw new NotFoundException(
          'Cliente não encontrado.',
        );
      }

      agendamento.cliente = cliente;
    }

    if (dados.servico) {
      const servico = await this.servicosRepository.findOneBy({
        id: dados.servico.id,
      });

      if (!servico) {
        throw new NotFoundException(
          'Serviço não encontrado.',
        );
      }

      agendamento.servico = servico;
    }

    const dataInicio = dados.data_hora_inicio
      ? new Date(dados.data_hora_inicio)
      : agendamento.data_hora_inicio;

    const dataFim = dados.data_hora_fim
      ? new Date(dados.data_hora_fim)
      : agendamento.data_hora_fim;

    await this.validarHorario(dataInicio, dataFim, id);

    agendamento.data_hora_inicio = dataInicio;
    agendamento.data_hora_fim = dataFim;

    if (dados.status !== undefined) {
      agendamento.status = dados.status;
    }

    if (dados.observacoes !== undefined) {
      agendamento.observacoes = dados.observacoes;
    }

    return this.agendamentosRepository.save(agendamento);
  }

  // Remover agendamento
  async remover(id: number): Promise<void> {
    const agendamento = await this.buscarPorId(id);

    await this.agendamentosRepository.remove(agendamento);
  }

  // Listar agendamentos por dia
  async listarPorDia(data: string): Promise<Agendamento[]> {
    const inicio = new Date(`${data}T00:00:00`);
    const fim = new Date(`${data}T00:00:00`);

    if (Number.isNaN(inicio.getTime())) {
      throw new BadRequestException('Data inválida.');
    }

    fim.setDate(fim.getDate() + 1);

    return this.agendamentosRepository
      .createQueryBuilder('agendamento')
      .leftJoinAndSelect('agendamento.cliente', 'cliente')
      .leftJoinAndSelect('agendamento.servico', 'servico')
      .where('agendamento.data_hora_inicio >= :inicio', {
        inicio,
      })
      .andWhere('agendamento.data_hora_inicio < :fim', {
        fim,
      })
      .orderBy('agendamento.data_hora_inicio', 'ASC')
      .getMany();
  }

  // Listar agendamentos por semana
  async listarPorSemana(data: string): Promise<Agendamento[]> {
    const inicio = new Date(`${data}T00:00:00`);

    if (Number.isNaN(inicio.getTime())) {
      throw new BadRequestException('Data inválida.');
    }

    const diaSemana = inicio.getDay();

    inicio.setDate(inicio.getDate() - diaSemana);

    const fim = new Date(inicio);
    fim.setDate(fim.getDate() + 7);

    return this.agendamentosRepository
      .createQueryBuilder('agendamento')
      .leftJoinAndSelect('agendamento.cliente', 'cliente')
      .leftJoinAndSelect('agendamento.servico', 'servico')
      .where('agendamento.data_hora_inicio >= :inicio', {
        inicio,
      })
      .andWhere('agendamento.data_hora_inicio < :fim', {
        fim,
      })
      .orderBy('agendamento.data_hora_inicio', 'ASC')
      .getMany();
  }
}
