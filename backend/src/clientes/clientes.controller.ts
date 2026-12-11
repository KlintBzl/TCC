
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { ClientesService } from './clientes.service';
import { Cliente } from './cliente.entity';

@Controller('clientes')
export class ClientesController {
  constructor(
    private readonly clientesService: ClientesService,
  ) {}

  // CREATE - Cadastrar cliente
  @Post()
  criar(@Body() dados: Partial<Cliente>): Promise<Cliente> {
    return this.clientesService.criar(dados);
  }

  // READ - Listar clientes
  @Get()
  listar(): Promise<Cliente[]> {
    return this.clientesService.listar();
  }

  // READ - Buscar cliente por ID
  @Get(':id')
  buscarPorId(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Cliente> {
    return this.clientesService.buscarPorId(id);
  }

  // UPDATE - Atualizar cliente
  @Put(':id')
  atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: Partial<Cliente>,
  ): Promise<Cliente> {
    return this.clientesService.atualizar(id, dados);
  }

  // DELETE - Remover cliente
  @Delete(':id')
  remover(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    return this.clientesService.remover(id);
  }
}
