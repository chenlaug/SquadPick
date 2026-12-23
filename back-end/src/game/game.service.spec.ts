import { Test, TestingModule } from '@nestjs/testing';
import { GameService } from './game.service.js';
import { Game } from '../generated/prisma/browser.js';
import { PrismaService } from '../prisma/prisma.service.js';

describe('GameService', () => {
  let service: GameService;

  const prismaMock = {
    game: {
      findMany: vi.fn(),
    },
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GameService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<GameService>(GameService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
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
      prismaMock.game.findMany.mockResolvedValue(mockGames);

      const result = await service.getGames();
      expect(result).toEqual(mockGames);
      expect(prismaMock.game.findMany).toHaveBeenCalledTimes(1);
    });
  });
});
