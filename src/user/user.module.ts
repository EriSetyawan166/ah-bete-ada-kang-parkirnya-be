import { Logger, Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { User } from './user.entity';
import { UserService } from './user.service';
import { UserRepository } from './user.repository';

@Module({
  imports: [
    MikroOrmModule.forFeature([User]),
  ],
  providers: [UserService, UserRepository, Logger],
  exports: [UserService],
})
export class UserModule {}