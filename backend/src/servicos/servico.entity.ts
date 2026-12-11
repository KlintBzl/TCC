
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('servicos')
export class Servico {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 100 })
  nome!: string;

  @Column({ type: 'text', nullable: true })
  descricao!: string | null;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  preco!: string;

  @Column({ type: 'integer' })
  duracao_minutos!: number;

  @Column({ type: 'boolean', nullable: true })
  ativo!: boolean | null;
}
