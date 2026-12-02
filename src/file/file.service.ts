import { Injectable } from '@nestjs/common';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

interface UploadedFileData {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
  filename?: string;
  path?: string;
}

@Injectable()
export class FileService {
  async upload(file: UploadedFileData, path: string) {
    return writeFile(path, file.buffer);
  }
}
