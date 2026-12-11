
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { Cliente } from '../clientes/cliente.entity';
import { Servico } from '../servicos/servico.entity';

@Entity('agendamentos')
export class Agendamento {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Cliente, { nullable: false })
  @JoinColumn({ name: 'cliente_id' })
  cliente!: Cliente;

  @ManyToOne(() => Servico, { nullable: false })
  @JoinColumn({ name: 'servico_id' })
  servico!: Servico;

  @Column({ type: 'timestamp' })
  data_hora_inicio!: Date;

  @Column({ type: 'timestamp' })
  data_hora_fim!: Date;

  @Column({ type: 'varchar', length: 20 })
  status!: string;

 @Column({ type: 'text', nullable: true })
  observacoes!: string | null;

  @CreateDateColumn({ name: 'criado_em', type: 'timestamp' })
  criado_em!: Date;
}
