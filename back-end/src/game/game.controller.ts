import { Controller, Get } from '@nestjs/common';
import { GameService } from './game.service.js';

@Controller('games')
export class GameController {
  constructor(private readonly game: GameService) {}

  @Get('')
  async getGames() {
    return this.game.getGames();
  }
}
