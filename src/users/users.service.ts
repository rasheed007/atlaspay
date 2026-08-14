import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly usersRepository: Repository<User>,
    ) {}

    async create(userData: DeepPartial<User>) {
        const user =  this.usersRepository.create(userData);

        return this.usersRepository.save(user)
    }

    findByEmail(email: string) {
        return this.usersRepository.findOne({
            where: { email },
        });
    }

    findAll() {
        return this.usersRepository.find();
    }

    async findById(id: number) {
        return this.usersRepository.findOne({
            where: { id },
        });
    }
}
