import { Controller, Get } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Controller('health')
export class HealthController {
  constructor(private readonly dataSource: DataSource) {}

  @Get()
  async check() {
    // Consulta mínima: no lee tablas ni consume ancho de banda real
    await this.dataSource.query('SELECT 1');
    return { status: 'ok' };
  }
}