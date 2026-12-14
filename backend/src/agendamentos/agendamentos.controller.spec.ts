
import { Test, TestingModule } from '@nestjs/testing';

import { AgendamentosController } from './agendamentos.controller';
import { AgendamentosService } from './agendamentos.service';

describe('AgendamentosController', () => {
  let controller: AgendamentosController;

  const mockAgendamentosService = {
    criar: jest.fn(),
    listar: jest.fn(),
    listarPorDia: jest.fn(),
    listarPorSemana: jest.fn(),
    buscarPorId: jest.fn(),
    atualizar: jest.fn(),
    remover: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AgendamentosController],
      providers: [
        {
          provide: AgendamentosService,
          useValue: mockAgendamentosService,
        },
      ],
    }).compile();

    controller = module.get<AgendamentosController>(
      AgendamentosController,
    );
  });

  it('deve estar definido', () => {
    expect(controller).toBeDefined();
  });
});
