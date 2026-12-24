import { IsNotEmpty, IsString, Length } from 'class-validator';

export class JoinRoomDto {
  @IsString()
  @Length(2, 20)
  @IsNotEmpty()
  pseudo: string;
}
