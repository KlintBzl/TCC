
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Cliente } from './cliente.entity';

@Injectable()
export class ClientesService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clientesRepository: Repository<Cliente>,
  ) {}

  // CREATE - Cadastrar cliente
  async criar(dados: Partial<Cliente>): Promise<Cliente> {
    if (!dados.nome?.trim() || !dados.telefone?.trim()) {
      throw new BadRequestException(
        'Nome e telefone são obrigatórios.',
      );
    }

    const cliente = this.clientesRepository.create(dados);
    return this.clientesRepository.save(cliente);
  }

  // READ - Listar clientes
  async listar(): Promise<Cliente[]> {
    return this.clientesRepository.find({
      order: { nome: 'ASC' },
    });
  }

  // READ - Buscar cliente por ID
  async buscarPorId(id: number): Promise<Cliente> {
    const cliente = await this.clientesRepository.findOne({
      where: { id },
    });

    if (!cliente) {
      throw new NotFoundException('Cliente não encontrado.');
    }

    return cliente;
  }

  // UPDATE - Atualizar cliente
  async atualizar(
    id: number,
    dados: Partial<Cliente>,
  ): Promise<Cliente> {
    const cliente = await this.buscarPorId(id);

    if (dados.nome !== undefined && !dados.nome.trim()) {
      throw new BadRequestException('O nome não pode ficar vazio.');
    }

    if (dados.telefone !== undefined && !dados.telefone.trim()) {
      throw new BadRequestException('O telefone não pode ficar vazio.');
    }

    Object.assign(cliente, dados, { id });

    return this.clientesRepository.save(cliente);
  }

  // DELETE - Remover cliente
  async remover(id: number): Promise<void> {
    const cliente = await this.buscarPorId(id);
    await this.clientesRepository.remove(cliente);
  }
}
