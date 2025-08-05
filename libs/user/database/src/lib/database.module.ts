import {Module} from '@nestjs/common';
import {KyselyService} from "./kysely.service";

@Module({
  controllers: [],
  providers: [KyselyService],
  exports: [KyselyService],
})
export class DatabaseModule {
}
