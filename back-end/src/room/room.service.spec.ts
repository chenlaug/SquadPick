import { Test, TestingModule } from '@nestjs/testing';
import { RoomService } from './room.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import CreateRoomDto from './DTO/CreateRoomDto.js';

describe('RoomService', () => {
  let service: RoomService;

  const prismaMock = {
    room: {
      create: vi.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RoomService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<RoomService>(RoomService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createRoom', () => {
    it('should create a room and return the room code', async () => {
      const mockRoomData: CreateRoomDto = {
        playerCount: 4,
        platform: 'PC',
        maxPrice: 5,
        genres: ['Action', 'Adventure'],
      };

      prismaMock.room.create.mockResolvedValue({});

      const result = await service.create(mockRoomData);

      expect(result).toHaveLength(16); // Check if the returned code is 16 characters long
      expect(result).toMatch(/^[A-Z0-9]{16}$/); // Check if the returned code is a valid 16-character alphanumeric string
      expect(prismaMock.room.create).toHaveBeenCalledWith({
        data: {
          ...mockRoomData,
          code: result,
        },
      });
    });

    it('should throw an error if room creation fails', async () => {
      const mockRoomData: CreateRoomDto = {
        playerCount: 4,
        platform: 'PC',
        maxPrice: 5,
        genres: ['Action', 'Adventure'],
      };

      prismaMock.room.create.mockRejectedValue(
        new Error('Failed to create room'),
      );

      await expect(service.create(mockRoomData)).rejects.toThrow(
        'Failed to create room',
      );
    });
  });
});
