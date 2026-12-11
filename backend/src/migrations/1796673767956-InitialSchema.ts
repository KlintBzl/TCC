import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1796673767956 implements MigrationInterface {
    name = 'InitialSchema1796673767956'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "clientes" ("id" SERIAL NOT NULL, "nome" character varying(100) NOT NULL, "telefone" character varying(20) NOT NULL, "email" character varying(150), "criado_em" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_d76bf3571d906e4e86470482c08" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "servicos" ("id" SERIAL NOT NULL, "nome" character varying(100) NOT NULL, "descricao" text, "preco" numeric(10,2) NOT NULL, "duracao_minutos" integer NOT NULL, "ativo" boolean, CONSTRAINT "PK_91c99670ea2115d2028a48c5e0e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "agendamentos" ("id" SERIAL NOT NULL, "data_hora_inicio" TIMESTAMP NOT NULL, "data_hora_fim" TIMESTAMP NOT NULL, "status" character varying(20) NOT NULL, "observacoes" text, "criado_em" TIMESTAMP NOT NULL DEFAULT now(), "cliente_id" integer NOT NULL, "servico_id" integer NOT NULL, CONSTRAINT "PK_3890b7448ebc7efdfd1d43bf0c7" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "agendamentos" ADD CONSTRAINT "FK_85e795b2f97d2f012070453d5ec" FOREIGN KEY ("cliente_id") REFERENCES "clientes"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "agendamentos" ADD CONSTRAINT "FK_32b9bd3190245a0077cdf41d95f" FOREIGN KEY ("servico_id") REFERENCES "servicos"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "agendamentos" DROP CONSTRAINT "FK_32b9bd3190245a0077cdf41d95f"`);
        await queryRunner.query(`ALTER TABLE "agendamentos" DROP CONSTRAINT "FK_85e795b2f97d2f012070453d5ec"`);
        await queryRunner.query(`DROP TABLE "agendamentos"`);
        await queryRunner.query(`DROP TABLE "servicos"`);
        await queryRunner.query(`DROP TABLE "clientes"`);
    }

}
