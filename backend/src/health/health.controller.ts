
import { Controller, Get } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Controller('health')
export class HealthController {
  constructor(private readonly dataSource: DataSource) {}

  @Get()
  async check() {
    let database: 'connected' | 'disconnected' = 'disconnected';

    try {
      if (this.dataSource.isInitialized) {
        await this.dataSource.query('SELECT 1');
        database = 'connected';
      }
    } catch {
      database = 'disconnected';
    }

    return {
      api: 'online',
      database,
      timestamp: new Date().toISOString(),
    };
  }
}
