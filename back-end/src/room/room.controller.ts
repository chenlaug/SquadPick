import { Body, Controller, Post } from '@nestjs/common';
import { RoomService } from './room.service.js';
import CreateRoomDto from './DTO/CreateRoomDto.js';

@Controller('room')
export class RoomController {
  constructor(private readonly roomService: RoomService) {}

  @Post('')
  async createRoom(@Body() roomData: CreateRoomDto): Promise<string> {
    return await this.roomService.create(roomData);
  }
}
