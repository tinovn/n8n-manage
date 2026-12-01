import { IsEmail, IsNotEmpty, Matches } from 'class-validator';
import { SAFE_EMAIL_PATTERN } from './patterns';

export class Disable2faDto {
  @IsEmail()
  @Matches(SAFE_EMAIL_PATTERN, { message: 'Email format is not valid.' })
  @IsNotEmpty()
  email: string;
}
