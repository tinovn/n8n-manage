import { IsEmail, IsNotEmpty, IsString, Matches } from 'class-validator';
import { DOMAIN_PATTERN, SAFE_EMAIL_PATTERN } from './patterns';

export class ChangeDomainDto {
  @IsString()
  @IsNotEmpty()
  @Matches(DOMAIN_PATTERN, {
    message: 'New domain format is not valid.',
  })
  newDomain: string;

  @IsEmail()
  @Matches(SAFE_EMAIL_PATTERN, { message: 'Email format is not valid.' })
  @IsNotEmpty()
  newEmail: string;

  @IsNotEmpty()
  ip: string;
}
