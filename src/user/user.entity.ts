import { Entity, Property } from "@mikro-orm/mysql";
import { BaseEntity } from "../base.entity";
import { IsEmail, IsNotEmpty, IsString } from "class-validator";

@Entity()
export class User extends BaseEntity {

    @Property()
    @IsNotEmpty()
    googleId!: string;

    @Property()
    @IsNotEmpty()
    @IsEmail()
    email!: string;

    @Property({ nullable: true })
    @IsString()
    name?: string;

    @Property({ nullable: true })
    picture?: string;
    
    constructor(
        googleId: string,
        email: string,
        name?: string,
        picture?: string,
    ) {
        super();
        this.googleId = googleId;
        this.email = email;
        this.name = name;
        this.picture = picture;
    }
}

