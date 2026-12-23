import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import CreateRoomDto from './DTO/CreateRoomDto.js';

@Injectable()
export class RoomService {
  constructor(private readonly prisma: PrismaService) {}

  async createRoom(roomData: CreateRoomDto): Promise<String> {
    return await 'Room created successfully';
  }
}
