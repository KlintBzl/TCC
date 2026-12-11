
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { HealthModule } from './health/health.module';
import { Cliente } from './clientes/cliente.entity';
import { Servico } from './servicos/servico.entity';
import { Agendamento } from './agendamentos/agendamento.entity';
import { AgendamentosModule } from './agendamentos/agendamentos.module';
import { ClientesModule } from './clientes/clientes.module';
import { ServicosModule } from './servicos/servicos.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres' as const,
        url: config.get<string>('DATABASE_URL'),
        entities: [Cliente, Servico, Agendamento],
        synchronize: false,
        ssl: config.get<string>('DATABASE_URL')
          ? { rejectUnauthorized: false }
          : false,
        retryAttempts: 3,
        retryDelay: 3000,
      }),
    }),

    HealthModule,

    AgendamentosModule,

    ClientesModule,

    ServicosModule,
  ],
})
export class AppModule {}
