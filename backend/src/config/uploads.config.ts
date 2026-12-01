import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

export const UPLOADS_DIR = process.env.UPLOADS_DIR
  ? resolve(process.env.UPLOADS_DIR)
  : join(process.cwd(), 'uploads');

mkdirSync(UPLOADS_DIR, { recursive: true });
