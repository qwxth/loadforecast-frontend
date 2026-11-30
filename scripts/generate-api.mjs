import { resolve } from 'node:path';
import { generateApi } from 'swagger-typescript-api';

const input = process.argv[2] ?? 'openapi/spec.json';
await generateApi({
  input: resolve(input),
  output: resolve('src/api/generated'),
  fileName: 'Api.ts',
  httpClientType: 'axios',
  extractRequestParams: true,
});
