import { IsDateString, IsEmail, IsPhoneNumber, MaxLength, MinLength } from "class-validator"

export class CreateContactDto {
  
  @MinLength(3)
  @MaxLength(50)
  name: string

  @IsPhoneNumber('ID')
  phone: string

  @IsEmail()
  email: string
}
