import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { timingSafeEqual } from 'crypto';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const apiKey = request.headers['tng-api-key'];

    // Mọi yêu cầu đều phải có khoá, kể cả từ localhost.
    const validApiKey = process.env.AGENT_API_KEY;
    if (!validApiKey) {
      throw new UnauthorizedException('AGENT_API_KEY is not configured.');
    }

    if (typeof apiKey === 'string' && apiKey.length === validApiKey.length && timingSafeEqual(Buffer.from(apiKey), Buffer.from(validApiKey))) {
      return true;
    }
    throw new UnauthorizedException('Invalid or missing API Key.');
  }
}
