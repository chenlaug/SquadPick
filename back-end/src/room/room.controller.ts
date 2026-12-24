import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import CreateRoomDto from './DTO/CreateRoomDto.js';
import { JoinRoomDto } from './DTO/JoinRoomDto.js';
import { RoomService } from './room.service.js';

@Controller('room')
export class RoomController {
  constructor(private readonly roomService: RoomService) {}

  @Post('')
  async createRoom(@Body() roomData: CreateRoomDto): Promise<{ code: string }> {
    const code = await this.roomService.create(roomData);
    return { code };
  }

  @Get(':code')
  async findOne(@Param('code') code: string) {
    return await this.roomService.findByCode(code);
  }

  @Post(':code/join')
  async joinRoom(@Param('code') code: string, @Body() pseudo: JoinRoomDto) {
    return await this.roomService.joinRoom(code, pseudo);
  }
}
