
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';

import { AgendamentosService } from './agendamentos.service';
import { Agendamento } from './agendamento.entity';
import { Cliente } from '../clientes/cliente.entity';
import { Servico } from '../servicos/servico.entity';

describe('AgendamentosService', () => {
  let service: AgendamentosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AgendamentosService,
        {
          provide: getRepositoryToken(Agendamento),
          useValue: {},
        },
        {
          provide: getRepositoryToken(Cliente),
          useValue: {},
        },
        {
          provide: getRepositoryToken(Servico),
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<AgendamentosService>(AgendamentosService);
  });

  it('deve estar definido', () => {
    expect(service).toBeDefined();
  });
});
