import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Game } from '../generated/prisma/browser.js';

@Injectable()
export class GameService {
  constructor(private readonly prisma: PrismaService) {}

  async getGames(): Promise<Game[]> {
    return await this.prisma.game.findMany();
  }
}
