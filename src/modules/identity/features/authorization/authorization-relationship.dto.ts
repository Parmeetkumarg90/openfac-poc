import { IsNotEmpty, IsString } from 'class-validator';

export class AuthorizationRelationshipDto {
  @IsString()
  @IsNotEmpty()
  user!: string;

  @IsString()
  @IsNotEmpty()
  relation!: string;

  @IsString()
  @IsNotEmpty()
  object!: string;
}
