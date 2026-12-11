
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Servico } from './servico.entity';

@Injectable()
export class ServicosService {
  constructor(
    @InjectRepository(Servico)
    private readonly servicosRepository: Repository<Servico>,
  ) {}

  // CREATE - Cadastrar serviço
  async criar(dados: Partial<Servico>): Promise<Servico> {
    if (!dados.nome?.trim()) {
      throw new BadRequestException(
        'O nome do serviço é obrigatório.',
      );
    }

    if (
      dados.preco === undefined ||
      dados.preco === null ||
      Number(dados.preco) <= 0 ||
      !Number.isFinite(Number(dados.preco))
    ) {
      throw new BadRequestException(
        'O preço deve ser maior que zero.',
      );
    }

    if (
      dados.duracao_minutos === undefined ||
      !Number.isInteger(dados.duracao_minutos) ||
      dados.duracao_minutos <= 0
    ) {
      throw new BadRequestException(
        'A duração deve ser um número inteiro maior que zero.',
      );
    }

    const servico = this.servicosRepository.create(dados);
    return this.servicosRepository.save(servico);
  }

  // READ - Listar serviços
  async listar(): Promise<Servico[]> {
    return this.servicosRepository.find({
      order: { nome: 'ASC' },
    });
  }

  // READ - Buscar serviço por ID
  async buscarPorId(id: number): Promise<Servico> {
    const servico = await this.servicosRepository.findOne({
      where: { id },
    });

    if (!servico) {
      throw new NotFoundException('Serviço não encontrado.');
    }

    return servico;
  }

  // UPDATE - Atualizar serviço
  async atualizar(
    id: number,
    dados: Partial<Servico>,
  ): Promise<Servico> {
    const servico = await this.buscarPorId(id);

    if (dados.nome !== undefined && !dados.nome.trim()) {
      throw new BadRequestException(
        'O nome não pode ficar vazio.',
      );
    }

    if (dados.preco !== undefined) {
      const preco = Number(dados.preco);

      if (!Number.isFinite(preco) || preco <= 0) {
        throw new BadRequestException(
          'O preço deve ser maior que zero.',
        );
      }
    }

    if (dados.duracao_minutos !== undefined) {
      if (
        !Number.isInteger(dados.duracao_minutos) ||
        dados.duracao_minutos <= 0
      ) {
        throw new BadRequestException(
          'A duração deve ser um número inteiro maior que zero.',
        );
      }
    }

    Object.assign(servico, dados, { id });

    return this.servicosRepository.save(servico);
  }

  // DELETE - Remover serviço
  async remover(id: number): Promise<void> {
    const servico = await this.buscarPorId(id);
    await this.servicosRepository.remove(servico);
  }
}
