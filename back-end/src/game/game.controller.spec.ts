import { Test, TestingModule } from '@nestjs/testing';
import { GameController } from './game.controller.js';
import { Game } from '../generated/prisma/browser.js';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { GameService } from './game.service.js';

describe('GameController', () => {
  let controller: GameController;
  const prismaMock = {
    getGames: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GameController],
      providers: [{ provide: GameService, useValue: prismaMock }],
    }).compile();

    controller = module.get<GameController>(GameController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getGames', () => {
    it('should return an array of games', async () => {
      const mockGames: Game[] = [
        {
          id: '1',
          name: 'Game 1',
          imageUrl: 'image1.png',
          minPlayers: 1,
          maxPlayers: 4,
          priceCents: 0,
          platforms: ['PC'],
          genres: ['Action'],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '2',
          name: 'Game 2',
          imageUrl: 'image2.png',
          minPlayers: 2,
          maxPlayers: 8,
          priceCents: 1999,
          platforms: ['PLAYSTATION'],
          genres: ['Adventure'],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];
      prismaMock.getGames.mockResolvedValue(mockGames);

      const result = await controller.getGames();
      expect(result).toEqual(mockGames);
      expect(prismaMock.getGames).toHaveBeenCalledTimes(1);
    });
  });
});
