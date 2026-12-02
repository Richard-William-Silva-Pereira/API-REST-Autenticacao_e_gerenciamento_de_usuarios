import {
  Controller,
  Post,
  Body,
  Get,
  Put,
  Patch,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { CreateUserDTO } from './dto/create-user.dto.js';
import { UpdatePutUserDTO } from './dto/update-put-user.dto.js';
import { UpdatePatchtUserDTO } from './dto/update-patch-user.dto.js';
import { UserService } from './user.service.js';
import { LogInterceptor } from '../interceptors/log.interceptors.js';
import { ParamId } from '../decoratorsCustom/param-id.decorator.js';
import { Roles } from '../decoratorsCustom/roles.decorator.js';
import { Role } from '../enums/role.enum.js';
import { RoleGuard } from '../guards/role.guard.js';
import { AuthGuard } from '../guards/auth.guard.js';

@Roles(Role.Admin)
// @UseInterceptors(LogInterceptor)
@UseGuards(AuthGuard, RoleGuard)
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}
  // @UseInterceptors(LogInterceptor)

  @Post()
  async create(@Body() data: CreateUserDTO) {
    return this.userService.create(data);
  }

  @Get()
  async list() {
    return this.userService.list();
  }
  @Get(':id')
  async show(@ParamId() id: number) {
    return this.userService.show(id);
  }
  @Put(':id')
  async update(@Body() data: UpdatePutUserDTO, @ParamId() id: number) {
    return this.userService.update(id, data);
  }
  @Patch(':id')
  async updatePartial(
    @Body() data: UpdatePatchtUserDTO,
    @ParamId() id: number,
  ) {
    return this.userService.updatePartial(id, data);
  }
  @Delete(':id')
  async delete(@ParamId() id: number) {
    return this.userService.delete(id);
  }
}
