import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service.js';
import CreateRoomDto from './DTO/CreateRoomDto.js';
import { RoomService } from './room.service.js';

describe('RoomService', () => {
  let service: RoomService;

  const prismaMock = {
    room: {
      create: vi.fn(),
      findUnique: vi.fn(),
    },
    player: {
      create: vi.fn(),
    },
  };

  beforeEach(async () => {
    vi.clearAllMocks();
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

  describe('findByCode', () => {
    it('should return the room matching the code', async () => {
      const mockRoom = {
        id: 'room-1',
        code: '5F54C957AB807EBE',
        playerCount: 4,
        platform: 'PC',
        maxPrice: 5,
        genres: ['Action', 'Adventure'],
        createdAt: new Date('2026-12-24'),
        player: [],
      };

      prismaMock.room.findUnique.mockResolvedValue(mockRoom);

      const result = await service.findByCode('5f54c957ab807ebe');

      expect(result).toEqual(mockRoom);
      expect(prismaMock.room.findUnique).toHaveBeenCalledWith({
        where: { code: '5F54C957AB807EBE' },
        include: { player: true },
      });
    });

    it('should throw a NotFoundException if the room does not exist', async () => {
      prismaMock.room.findUnique.mockResolvedValue(null);

      await expect(service.findByCode('UNKNOWN')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('joinRoom', () => {
    it('should add the player and return the room code when there is a free slot', async () => {
      const mockPlayer = { id: 'player-2', pseudo: 'Bob', roomId: 'room-1' };
      prismaMock.room.findUnique.mockResolvedValue({
        id: 'room-1',
        code: '5F54C957AB807EBE',
        playerCount: 2,
        player: [{ id: 'player-1', pseudo: 'Alice', roomId: 'room-1' }],
      });
      prismaMock.player.create.mockResolvedValue(mockPlayer);

      const result = await service.joinRoom('5f54c957ab807ebe', {
        pseudo: 'Bob',
      });

      // The stored code is returned, not the one typed by the player
      expect(result).toBe('5F54C957AB807EBE');
      expect(prismaMock.player.create).toHaveBeenCalledWith({
        data: { pseudo: 'Bob', roomId: 'room-1' },
      });
    });

    it('should throw a ConflictException if the room is full', async () => {
      prismaMock.room.findUnique.mockResolvedValue({
        id: 'room-1',
        playerCount: 1,
        player: [{ id: 'player-1', pseudo: 'Alice', roomId: 'room-1' }],
      });

      await expect(
        service.joinRoom('ABC', { pseudo: 'Bob' }),
      ).rejects.toThrow(ConflictException);
      expect(prismaMock.player.create).not.toHaveBeenCalled();
    });

    it('should throw a NotFoundException if the room does not exist', async () => {
      prismaMock.room.findUnique.mockResolvedValue(null);

      await expect(
        service.joinRoom('UNKNOWN', { pseudo: 'Bob' }),
      ).rejects.toThrow(NotFoundException);
      expect(prismaMock.player.create).not.toHaveBeenCalled();
    });

    it('should throw an error if player creation fails', async () => {
      prismaMock.room.findUnique.mockResolvedValue({
        id: 'room-1',
        code: '5F54C957AB807EBE',
        playerCount: 2,
        player: [],
      });
      prismaMock.player.create.mockRejectedValue(
        new Error('Failed to create player'),
      );

      await expect(
        service.joinRoom('5F54C957AB807EBE', { pseudo: 'Bob' }),
      ).rejects.toThrow('Failed to create player');
    });
  });
});
