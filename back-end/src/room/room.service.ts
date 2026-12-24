import { Injectable, NotFoundException } from '@nestjs/common';
import { randomBytes } from 'crypto';
import { Room } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import CreateRoomDto from './DTO/CreateRoomDto.js';

@Injectable()
export class RoomService {
  constructor(private readonly prisma: PrismaService) {}

  async create(roomData: CreateRoomDto): Promise<string> {
    const code = this.generateRoomCode();
    await this.prisma.room.create({
      data: {
        code: code,
        playerCount: roomData.playerCount,
        platform: roomData.platform,
        maxPrice: roomData.maxPrice,
        genres: roomData.genres,
      },
    });

    return code;
  }

  async findByCode(code: string): Promise<Room> {
    const room = await this.prisma.room.findUnique({
      where: { code: code.toUpperCase() },
    });
    if (!room) {
      throw new NotFoundException('Room not found');
    }
    return room;
  }

  // methode to generate a random room code 16 caracters long
  private generateRoomCode(): string {
    return randomBytes(8).toString('hex').toUpperCase();
  }
}
