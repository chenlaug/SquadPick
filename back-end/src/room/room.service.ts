import { Body, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import CreateRoomDto from './DTO/CreateRoomDto.js';
import { randomBytes } from 'crypto';

@Injectable()
export class RoomService {
  constructor(private readonly prisma: PrismaService) {}

  async create(roomData: CreateRoomDto): Promise<String> {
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

  // methode to generate a random room code 16 caracters long
  private generateRoomCode(): string {
    return randomBytes(8).toString('hex').toUpperCase();
  }
}
