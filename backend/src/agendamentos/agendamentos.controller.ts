
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  Query,
  BadRequestException,
} from '@nestjs/common';

import { AgendamentosService } from './agendamentos.service';
import { Agendamento } from './agendamento.entity';

import {
  criarAgendamentoSchema,
  atualizarAgendamentoSchema,
} from './agendamento.schema';

@Controller('agendamentos')
export class AgendamentosController {
  constructor(
    private readonly agendamentosService: AgendamentosService,
  ) {}

  @Post()
  criar(@Body() dados: unknown): Promise<Agendamento> {
    const resultado = criarAgendamentoSchema.safeParse(dados);

    if (!resultado.success) {
      throw new BadRequestException({
        mensagem: 'Dados do agendamento inválidos.',
        erros: resultado.error.flatten(),
      });
    }

    return this.agendamentosService.criar(resultado.data);
  }

  @Get()
  listar(): Promise<Agendamento[]> {
    return this.agendamentosService.listar();
  }

  @Get('dia')
  listarPorDia(@Query('data') data: string): Promise<Agendamento[]> {
    return this.agendamentosService.listarPorDia(data);
  }

  @Get('semana')
  listarPorSemana(@Query('data') data: string): Promise<Agendamento[]> {
    return this.agendamentosService.listarPorSemana(data);
  }

  @Get(':id')
  buscarPorId(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Agendamento> {
    return this.agendamentosService.buscarPorId(id);
  }

  @Put(':id')
  atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: unknown,
  ): Promise<Agendamento> {
    const resultado = atualizarAgendamentoSchema.safeParse(dados);

    if (!resultado.success) {
      throw new BadRequestException({
        mensagem: 'Dados de atualização inválidos.',
        erros: resultado.error.flatten(),
      });
    }

    return this.agendamentosService.atualizar(id, resultado.data);
  }

  @Delete(':id')
  remover(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.agendamentosService.remover(id);
  }
}
