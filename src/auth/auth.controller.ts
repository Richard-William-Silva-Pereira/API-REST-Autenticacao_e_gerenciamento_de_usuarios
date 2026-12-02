import {
  BadRequestException,
  Body,
  Controller,
  FileTypeValidator,
  MaxFileSizeValidator,
  ParseFilePipe,
  Post,
  UploadedFile,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { AuthLoginDTO } from './dto/auth-login.dto.js';
import { AuthRegisterDTO } from './dto/auth-register.dto.js';
import { AuthForgetDTO } from './dto/auth-forget.dto.js';
import { AuthResetDTO } from './dto/auth-reset.dto.js';
import { AuthService } from './auth.service.js';
import { User } from '../decoratorsCustom/user.decorator.js';
import { AuthGuard } from '../guards/auth.guard.js';
import {
  FileFieldsInterceptor,
  FileInterceptor,
  FilesInterceptor,
} from '@nestjs/platform-express';
import { FileService } from '../file/file.service.js';
import { join } from 'path';

interface UploadedPhotoFile {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
  filename?: string;
  path?: string;
}

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly fileService: FileService,
  ) {}

  @Post('login')
  async login(@Body() { email, password }: AuthLoginDTO) {
    return this.authService.login(email, password);
  }

  @Post('register')
  async register(@Body() body: AuthRegisterDTO) {
    return this.authService.register(body);
  }

  @Post('forget')
  async forget(@Body() { email }: AuthForgetDTO) {
    return this.authService.forget(email);
  }

  @Post('reset')
  async reset(@Body() { password, token }: AuthResetDTO) {
    return this.authService.reset(password, token);
  }

  @Post('me')
  async me(@User() userId: unknown) {
    return { userId };
  }

  @UseInterceptors(FileInterceptor('file'))
  @UseGuards(AuthGuard)
  @Post('photo') // tem que se atentar ao limite de megas de upload por arquivo
  async uploadPhoto(
    @User() userId: unknown,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new FileTypeValidator({ fileType: 'image/png' }),
          new MaxFileSizeValidator({ maxSize: 1024 * 10000 }),
        ],
      }),
    )
    photo: UploadedPhotoFile,
  ) {
    const path = join(
      import.meta.dirname,
      '..',
      '..',
      'storage',
      'photos',
      `photo-${userId}-${photo.originalname}`,
    );
    try {
      await this.fileService.upload(photo, path);
    } catch (e) {
      throw new BadRequestException(e);
    }
    return { sucess: true };
  }

  // Podemos fazer upload de mais de um arquivo vindo do body
  /*
  @UseInterceptors(FileInterceptor('files'))
  @UseGuards(AuthGuard)
  @Post('files')
  async uploadFiles(
    @User() userId: unknown,
    @UploadedFiles() files: UploadedPhotoFile,
  ) {
    return files;
  }

  @UseInterceptors(
    FileFieldsInterceptor([
      {
        name: 'photo',
        maxCount: 1,
      },
      {
        name: 'documents',
        maxCount: 10,
      },
    ]),
  )
  @UseGuards(AuthGuard)
  @Post('files-fields')
  async uploadFilesFields(
    @User() userId: unknown,
    @UploadedFiles()
    files: { photo: UploadedPhotoFile; documents: Express.Multer.File[] },
  ) {
    return files;
  }
   */
}
