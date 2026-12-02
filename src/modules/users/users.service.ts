// Service - это файл, в котором мы происываем бизнес логику нашего модуля
import { Injectable } from '@nestjs/common';

import UsersRepository from './users.repository.js';
import User from './users.entity.js';
import { ROLES } from './enum/roles.enum.js';
// import { UserResponseDto } from './dto/responses/user-response.dto.js';
// import { UserCreateDTO } from './dto/requests/user-сreate.dto.js';
// import { UserUpdateDTO } from './dto/requests/user-update.dto.js';
// import UsersMapper from './dto/users.mapper.js';
import {
  UserCreateDTO,
  UserResponseDto,
  UserUpdateDTO,
  UsersMapper,
} from './dto/index.js';

@Injectable()
class UsersService {
  constructor(
    private readonly repositoty: UsersRepository,
    private readonly usersMapper: UsersMapper,
  ) {}

  async createUser(userCreateDto: UserCreateDTO): Promise<UserResponseDto> {
    const entity: User =
      this.usersMapper.mapUserCreateDtoToEntity(userCreateDto);

    await this.repositoty.createUser(entity);
    return this.usersMapper.mapEntityToUserResponseDto(entity);
  }

  async getAllActiveUsers() {}

  async getActiveUserById(id: number) {}
}

export default UsersService;
