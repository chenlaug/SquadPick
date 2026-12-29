import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomBytes } from 'crypto';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import CreateRoomDto from './DTO/CreateRoomDto.js';
import { JoinRoomDto } from './DTO/JoinRoomDto.js';

export type RoomWithPlayers = Prisma.RoomGetPayload<{
  include: { player: true };
}>;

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

  async findByCode(code: string): Promise<RoomWithPlayers> {
    const room = await this.prisma.room.findUnique({
      where: { code: code.toUpperCase() },
      include: { player: true },
    });

    if (!room) {
      throw new NotFoundException('Room not found');
    }
    return room;
  }

  async joinRoom(code: string, { pseudo }: JoinRoomDto): Promise<string> {
    const room = await this.findByCode(code);

    if (room.player.length >= room.playerCount) {
      throw new ConflictException('Room is full');
    }
    await this.prisma.player.create({
      data: { pseudo, roomId: room.id },
    });

    return room.code;
  }

  // methode to generate a random room code 16 caracters long
  private generateRoomCode(): string {
    return randomBytes(8).toString('hex').toUpperCase();
  }
}
