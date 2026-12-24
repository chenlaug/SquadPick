import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import CreateRoomDto from './DTO/CreateRoomDto.js';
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
}
