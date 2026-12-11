
import { Controller, Get } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Controller('health')
export class HealthController {
  constructor(private readonly dataSource: DataSource) {}

  @Get()
  async check() {
    try {
      const [info] = await this.dataSource.query(`
        SELECT
          current_database() AS banco,
          current_schema() AS schema_atual,
          current_setting('search_path') AS search_path,
          to_regclass('public.clientes') IS NOT NULL AS clientes_existe,
          to_regclass('public.servicos') IS NOT NULL AS servicos_existe,
          to_regclass('public.agendamentos') IS NOT NULL AS agendamentos_existe
      `);

      return {
        api: 'online',
        database: 'connected',
        diagnostico: info,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        api: 'online',
        database: 'disconnected',
        erro: error instanceof Error ? error.message : 'Erro desconhecido',
      };
    }
  }
}
