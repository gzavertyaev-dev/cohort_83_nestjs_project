import { Injectable } from '@nestjs/common';

import { ROLES } from '../enum/roles.enum.js';
import { UserResponseDto } from './responses/user-response.dto.js';
import { UserCreateDTO } from './requests/user-сreate.dto.js';
import User from '../users.entity.js';

@Injectable()
class UsersMapper {
  // Клиент будет делать запрос на создание пользователя с таким обьектом entity
  mapUserCreateDtoToEntity(usersCreateDto: UserCreateDTO): User {
    const userEntity: User = new User();

    userEntity.email = usersCreateDto.email;
    userEntity.password = usersCreateDto.password;
    userEntity.name = usersCreateDto.name;
    userEntity.role = ROLES.CLIENT;
    userEntity.active = true;

    return userEntity;
  }

  // Преобразование данных из entity(данные их БД) в данные userResponseDto(то что мы присылаем фактически пользователю)
  mapEntityToUserResponseDto(entity: User): UserResponseDto {
    const userResponseDto: UserResponseDto = new UserResponseDto();

    userResponseDto.id = entity.id;
    userResponseDto.email = entity.email;
    userResponseDto.name = entity.name;
    userResponseDto.role = entity.role;

    return userResponseDto;
  }

  // Преобразование массива из entity в массив из userResponseDto
  mapEntityListToUserResponseDtoList(entityList: User[]): UserResponseDto[] {
    return entityList.map((entity: User) =>
      this.mapEntityToUserResponseDto(entity),
    );
  }
}

export default UsersMapper;
