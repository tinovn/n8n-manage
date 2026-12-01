import { IsEmail, IsNotEmpty, IsString, Matches } from 'class-validator';
import { DOMAIN_PATTERN, SAFE_EMAIL_PATTERN } from './patterns';

export class InstallN8nDto {
  @IsString()
  @IsNotEmpty()
  @Matches(DOMAIN_PATTERN, {
    message: 'Domain format is not valid.',
  })
  domain: string;

  @IsEmail()
  @Matches(SAFE_EMAIL_PATTERN, { message: 'Email format is not valid.' })
  @IsNotEmpty()
  email: string;
}
