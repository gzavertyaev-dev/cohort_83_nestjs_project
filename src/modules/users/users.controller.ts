// Controller - слой, отвечающий за примем HTTP запросов от клиента, и также отвечает за ответ на клиент
import {
  Body,
  Controller,
  Get,
  Post,
  Put,
  Delete,
  HttpCode,
  HttpStatus,
  Param,
  ParseEnumPipe,
  ParseIntPipe,
} from '@nestjs/common';
import { ROLES } from './enum/roles.enum.js';
import UsersService from './users.service.js';
import { UserCreateDTO, UserResponseDto, UserUpdateDTO } from './dto/index.js';

// http://localhost:3000/users
@Controller('users')
class UsersController {
  constructor(private readonly service: UsersService) {}

  // Запрос на создание пользователя
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async registerUserRequest(
    @Body() userCreateDto: UserCreateDTO,
  ): Promise<UserResponseDto> {
    return await this.service.createUser(userCreateDto);
  }

  // Запрос на получени всех активных пользователей
  @Get()
  async getAllActiveUsersRequest(): Promise<UserResponseDto[]> {
    return await this.service.getAllActiveUsers();
  }

  // Запрос на получение пользователя по id - http://localhost:3000/users/123
  @Get(':id')
  // "123" => 123
  async getUserByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<UserResponseDto | null> {
    return await this.service.getActiveUserById(id);
  }

  // Обновление пользователя
  @Put(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async updateUserRequest(
    @Param('id', ParseIntPipe) id: number, // в id будет 1234
    @Body() userUpdateDto: UserUpdateDTO, // {newName: "Max"}
  ): Promise<void> {
    await this.service.updateUser(id, userUpdateDto);
  }

  // Удаление пользователя по id
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteUserRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.deleteUserById(id);
  }

  // Восстановление пользователя по id
  @Put(':id/restore')
  async restotreUserRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.restoreUserById(id);
  }

  // Обновление ролей пользователя - http://localhost:3000/users/123/set-role/ADMIN
  @Put(':userId/set-role/:role')
  @HttpCode(HttpStatus.NO_CONTENT)
  async setUserRoleReuquest(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('role', new ParseEnumPipe(ROLES)) role: ROLES,
  ): Promise<void> {
    await this.service.setRole(userId, role);
  }
}

export default UsersController;
