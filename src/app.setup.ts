import { INestApplication, ValidationPipe } from '@nestjs/common';
import { ApiKeyGuard } from './auth/api-key.guard';
import { IpWhitelistGuard } from './auth/ip-whitelist.guard';

/** Cấu hình dùng chung cho main.ts và bài kiểm bảo mật (src/security.spec.ts). */
export function setupApp(app: INestApplication): void {
  const expressApp = app.getHttpAdapter().getInstance();
  // Agent nhận kết nối trực tiếp (không qua proxy): request.ip là địa chỉ socket, không đọc X-Forwarded-For.
  expressApp.set('trust proxy', false);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );
  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: 'Content-Type, Authorization, tng-api-key',
  });
  app.useGlobalGuards(new IpWhitelistGuard(), new ApiKeyGuard());
}
