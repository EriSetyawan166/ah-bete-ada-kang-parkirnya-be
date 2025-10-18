import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class CreateUserDto {
    @IsNotEmpty()
    @IsString()
    googleId!: string;

    @IsNotEmpty()
    @IsEmail()
    email!: string;

    @IsString()
    name?: string;

    @IsString()
    picture?: string;
}