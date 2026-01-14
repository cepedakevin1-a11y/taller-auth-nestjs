import { IsEmail, IsString } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Formato de email incorrecto' })
  email: string;

  @IsString({ message: 'La contraseña es obligatoria' })
  password: string;
}