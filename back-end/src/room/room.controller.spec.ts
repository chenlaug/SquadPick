import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { RoomController } from './room.controller.js';
import CreateRoomDto from './DTO/CreateRoomDto.js';
import { RoomService } from './room.service.js';

describe('RoomController', () => {
  let controller: RoomController;

  const roomServiceMock = {
    create: vi.fn(),
    findByCode: vi.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RoomController],
      providers: [{ provide: RoomService, useValue: roomServiceMock }],
    }).compile();

    controller = module.get<RoomController>(RoomController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('createRoom', () => {
    it('should create a room and return the room code', async () => {
      const mockRoomData: CreateRoomDto = {
        playerCount: 4,
        platform: 'PC',
        maxPrice: 5,
        genres: ['Action', 'Adventure'],
      };
      const mockRoomCode = '5F54C957AB807EBE';

      roomServiceMock.create.mockResolvedValue(mockRoomCode);

      const result = await controller.createRoom(mockRoomData);

      expect(result).toEqual({ code: mockRoomCode });
      expect(roomServiceMock.create).toHaveBeenCalledWith(mockRoomData);
    });
  });

  describe('findOne', () => {
    it('should return the room matching the code', async () => {
      const mockRoom = {
        id: 'room-1',
        code: '5F54C957AB807EBE',
        playerCount: 4,
        platform: 'PC',
        maxPrice: 5,
        genres: ['Action', 'Adventure'],
        createdAt: new Date('2026-12-24'),
      };

      roomServiceMock.findByCode.mockResolvedValue(mockRoom);

      const result = await controller.findOne(mockRoom.code);

      expect(result).toEqual(mockRoom);
      expect(roomServiceMock.findByCode).toHaveBeenCalledWith(mockRoom.code);
    });

    it('should propagate the NotFoundException if the room does not exist', async () => {
      roomServiceMock.findByCode.mockRejectedValue(
        new NotFoundException('Room not found'),
      );

      await expect(controller.findOne('UNKNOWN')).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
