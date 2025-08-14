import { randomUUID } from 'crypto';

export interface Room {
  roomId: string;
  createdAt: Date;
  lastActiveAt: Date;
  inviteUrl: string;
}

class RoomManager {
  private rooms: Map<string, Room> = new Map();
  private cleanupInterval: NodeJS.Timeout | null = null;
  private readonly EXPIRY_HOURS = 24;

  constructor() {
    this.startCleanup();
  }

  /**
   * 生成短 UUID (8位)
   */
  private generateShortUUID(): string {
    return randomUUID().replace(/-/g, '').substring(0, 8);
  }

  /**
   * 生成邀请链接
   */
  private generateInviteUrl(roomId: string): string {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    return `${baseUrl}/rooms/${roomId}`;
  }

  /**
   * 创建新房间
   */
  createRoom(): Room {
    const roomId = this.generateShortUUID();
    const now = new Date();

    const room: Room = {
      roomId,
      createdAt: now,
      lastActiveAt: now,
      inviteUrl: this.generateInviteUrl(roomId),
    };

    this.rooms.set(roomId, room);
    return room;
  }

  /**
   * 获取房间信息
   */
  getRoom(roomId: string): Room | null {
    const room = this.rooms.get(roomId);
    if (!room) {
      return null;
    }

    // 检查是否过期
    const expiryTime = new Date(
      room.lastActiveAt.getTime() + this.EXPIRY_HOURS * 60 * 60 * 1000
    );
    if (new Date() > expiryTime) {
      this.rooms.delete(roomId);
      return null;
    }

    return room;
  }

  /**
   * 刷新房间活跃时间
   */
  refreshRoom(roomId: string): boolean {
    const room = this.rooms.get(roomId);
    if (!room) {
      return false;
    }

    // 检查是否过期
    const expiryTime = new Date(
      room.lastActiveAt.getTime() + this.EXPIRY_HOURS * 60 * 60 * 1000
    );
    if (new Date() > expiryTime) {
      this.rooms.delete(roomId);
      return false;
    }

    // 更新最后活跃时间
    room.lastActiveAt = new Date();
    this.rooms.set(roomId, room);
    return true;
  }

  /**
   * 删除房间
   */
  deleteRoom(roomId: string): boolean {
    return this.rooms.delete(roomId);
  }

  /**
   * 获取所有房间（用于调试）
   */
  getAllRooms(): Room[] {
    return Array.from(this.rooms.values());
  }

  /**
   * 获取房间数量
   */
  getRoomCount(): number {
    return this.rooms.size;
  }

  /**
   * 清理过期房间
   */
  private cleanupExpiredRooms(): void {
    const now = new Date();
    const expiredRooms: string[] = [];

    for (const [roomId, room] of this.rooms.entries()) {
      const expiryTime = new Date(
        room.lastActiveAt.getTime() + this.EXPIRY_HOURS * 60 * 60 * 1000
      );
      if (now > expiryTime) {
        expiredRooms.push(roomId);
      }
    }

    expiredRooms.forEach(roomId => {
      this.rooms.delete(roomId);
    });

    if (expiredRooms.length > 0) {
      console.log(`Cleaned up ${expiredRooms.length} expired rooms`);
    }
  }

  /**
   * 启动定期清理
   */
  private startCleanup(): void {
    // 每小时清理一次过期房间
    this.cleanupInterval = setInterval(
      () => {
        this.cleanupExpiredRooms();
      },
      60 * 60 * 1000
    ); // 1小时

    // 应用退出时清理定时器
    process.on('SIGINT', () => {
      this.stopCleanup();
    });
    process.on('SIGTERM', () => {
      this.stopCleanup();
    });
  }

  /**
   * 停止清理定时器
   */
  private stopCleanup(): void {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
      this.cleanupInterval = null;
    }
  }
}

// 创建全局房间管理器实例
export const roomManager = new RoomManager();
