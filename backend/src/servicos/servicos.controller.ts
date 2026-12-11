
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

import { ServicosService } from './servicos.service';
import { Servico } from './servico.entity';

@Controller('servicos')
export class ServicosController {
  constructor(
    private readonly servicosService: ServicosService,
  ) {}

  // CREATE - Cadastrar serviço
  @Post()
  criar(@Body() dados: Partial<Servico>): Promise<Servico> {
    return this.servicosService.criar(dados);
  }

  // READ - Listar serviços
  @Get()
  listar(): Promise<Servico[]> {
    return this.servicosService.listar();
  }

  // READ - Buscar serviço por ID
  @Get(':id')
  buscarPorId(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Servico> {
    return this.servicosService.buscarPorId(id);
  }

  // UPDATE - Atualizar serviço
  @Put(':id')
  atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: Partial<Servico>,
  ): Promise<Servico> {
    return this.servicosService.atualizar(id, dados);
  }

  // DELETE - Remover serviço
  @Delete(':id')
  remover(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    return this.servicosService.remover(id);
  }
}
