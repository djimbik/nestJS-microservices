import {Injectable, OnModuleDestroy} from "@nestjs/common";
import {Database} from "./database.types";
import {Kysely, PostgresDialect} from 'kysely';
import {Pool} from 'pg'

@Injectable()
export class KyselyService extends Kysely<Database> implements OnModuleDestroy {
  constructor() {
    super({
      dialect: new PostgresDialect({
        pool: new Pool({
          database: process.env.POSTGRES_DB,
          user: process.env.POSTGRES_USER,
          password: process.env.POSTGRES_PASSWORD,
          host: process.env.POSTGRES_HOST,
          port: Number(process.env.POSTGRES_PORT || 5432),
        })
      })
    });
  }

  async onModuleDestroy() {
    const adapter = this.getExecutor() as any
    await adapter?.adapter?.pool?.end?.()
  }
}
