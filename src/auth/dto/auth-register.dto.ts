import { IsString, IsEmail, MinLength } from 'class-validator';
import { CreateUserDTO } from '../../user/dto/create-user.dto.js';

export class AuthRegisterDTO extends CreateUserDTO {}
