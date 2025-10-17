import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import DBConfig from './mikro-orm.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ['.env'],
      isGlobal: true,
    }),
    // MikroOrmModule.forRoot(DBConfig),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
