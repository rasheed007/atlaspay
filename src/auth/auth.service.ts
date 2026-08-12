import { BadRequestException, Injectable } from '@nestjs/common';
import { PasswordService } from './password/password.service';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { UsersService } from 'src/users/users.service';


@Injectable()
export class AuthService {
    constructor(
        private readonly passwordService: PasswordService,

        private readonly usersService: UsersService,
    ) {}

    async register(createUserDto: CreateUserDto) {
        const existingUser = await this.usersService.findByEmail(
            createUserDto.email);

        if (existingUser) {
            throw new BadRequestException('Email already exists');
        };

        const hashedPassword = await this.passwordService.hashPassword(
            createUserDto.password,
        )

        const user = await this.usersService.create({
            ...createUserDto,
            password: hashedPassword,
        })

        return {
            id: user.id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            phone: user.phone,
        };
    }
}

