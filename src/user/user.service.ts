import { EntityManager } from "@mikro-orm/mysql";
import { UserRepository } from "./user.repository";
import { HttpException, HttpStatus, Injectable, InternalServerErrorException, Logger } from "@nestjs/common";
import { User } from "./user.entity";
import { CreateUserDto } from "./dto/create-user.dto";

@Injectable()
export class UserService {
    constructor(
        private readonly userRepository: UserRepository,
        private readonly em: EntityManager,
        private readonly logger: Logger,
    ) {}

    async findByGoogleId(googleId: string): Promise<User | null> {
        try{

            const user = await this.em.findOne(User, { googleId });
            return user;
        } catch (error) {

            this.logger.error('Failed to find user by google id', error);
            throw new InternalServerErrorException('Failed to find user by google id');
        }
    }

    async create(createUserDto: CreateUserDto): Promise<User> {
        try{
        const user = new User(createUserDto.googleId, createUserDto.email, createUserDto.name, createUserDto.picture);
            this.em.persist(user);
            await this.em.flush();
            return user;
        } catch (error) {
            if (error instanceof HttpException) {
                throw error;
            }
            this.logger.error('Failed to create user', error);
            throw new InternalServerErrorException('Failed to create user');
        }
    }
}   